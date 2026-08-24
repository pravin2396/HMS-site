import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import { Search, MapPin, Navigation, Building2, Check } from 'lucide-react';
import { searchLocation, reverseGeocode } from '../../services/mapService';
import { Modal, Button } from '../common/UIComponents';

// Fix Leaflet default icon issues in React/Webpack/Vite
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

// Custom Hospital Icon
const hospitalIcon = new L.Icon({
  iconUrl: 'https://cdn-icons-png.flaticon.com/512/3063/3063823.png',
  iconSize: [38, 38],
  iconAnchor: [19, 38],
  popupAnchor: [0, -38],
});

// Component to dynamically re-center map when coordinates change
const ChangeView = ({ center, zoom }) => {
  const map = useMap();
  useEffect(() => {
    if (center && center[0] && center[1]) {
      map.setView(center, zoom || 13);
    }
  }, [center, zoom, map]);
  return null;
};

// Interactive Pin Dragger / Clicker
const LocationMarker = ({ position, setPosition, onAddressFound }) => {
  useMapEvents({
    async click(e) {
      const { lat, lng } = e.latlng;
      setPosition([lat, lng]);
      const address = await reverseGeocode(lat, lng);
      if (onAddressFound) onAddressFound(address, { lat, lng });
    },
  });

  return position ? (
    <Marker position={position}>
      <Popup>
        <div className="text-xs font-medium">Selected Coordinates: {position[0].toFixed(4)}, {position[1].toFixed(4)}</div>
      </Popup>
    </Marker>
  ) : null;
};

/**
 * Interactive Address and Location Picker Modal with OpenStreetMap
 */
export const LocationPickerModal = ({ isOpen, onClose, onSelectLocation, initialAddress = '' }) => {
  const [query, setQuery] = useState(initialAddress);
  const [suggestions, setSuggestions] = useState([]);
  const [selectedCoords, setSelectedCoords] = useState([41.8781, -87.6298]); // Chicago default
  const [selectedAddress, setSelectedAddress] = useState(initialAddress || 'Chicago, IL, USA');
  const [searching, setSearching] = useState(false);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query) return;
    setSearching(true);
    try {
      const results = await searchLocation(query);
      setSuggestions(results);
      if (results.length > 0) {
        setSelectedCoords([results[0].lat, results[0].lng]);
        setSelectedAddress(results[0].display_name);
      }
    } finally {
      setSearching(false);
    }
  };

  const handleSelectSuggestion = (item) => {
    setSelectedCoords([item.lat, item.lng]);
    setSelectedAddress(item.display_name);
    setQuery(item.display_name);
    setSuggestions([]);
  };

  const handleConfirm = () => {
    if (onSelectLocation) {
      onSelectLocation({
        address: selectedAddress,
        coordinates: { lat: selectedCoords[0], lng: selectedCoords[1] },
      });
    }
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Select Address on OpenStreetMap" maxWidth="max-w-3xl">
      <div className="space-y-4">
        {/* Search Bar */}
        <form onSubmit={handleSearch} className="flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search street, area, city or zip code..."
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
            />
          </div>
          <Button type="submit" loading={searching} icon={Search}>
            Search
          </Button>
        </form>

        {/* Suggestion Dropdown */}
        {suggestions.length > 0 && (
          <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl shadow-lg divide-y divide-slate-100 dark:divide-slate-700 max-h-40 overflow-y-auto">
            {suggestions.map((item, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => handleSelectSuggestion(item)}
                className="w-full text-left px-3.5 py-2 text-xs text-slate-700 dark:text-slate-200 hover:bg-emerald-50 dark:hover:bg-slate-700/50 flex items-center gap-2"
              >
                <MapPin className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                <span className="truncate">{item.display_name}</span>
              </button>
            ))}
          </div>
        )}

        {/* Leaflet Map Canvas */}
        <div className="h-72 w-full rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 relative">
          <MapContainer
            center={selectedCoords}
            zoom={13}
            scrollWheelZoom={false}
            style={{ height: '100%', width: '100%' }}
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            <ChangeView center={selectedCoords} zoom={14} />
            <LocationMarker
              position={selectedCoords}
              setPosition={setSelectedCoords}
              onAddressFound={(addr, coords) => {
                setSelectedAddress(addr);
                setSelectedCoords([coords.lat, coords.lng]);
                setQuery(addr);
              }}
            />
          </MapContainer>
        </div>

        {/* Selected Address Preview */}
        <div className="p-3 bg-emerald-50/60 dark:bg-slate-800/60 border border-emerald-200/60 dark:border-slate-700 rounded-xl flex items-start gap-2.5">
          <MapPin className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
          <div className="flex-1 text-xs">
            <p className="font-semibold text-slate-800 dark:text-slate-200">Selected Location:</p>
            <p className="text-slate-600 dark:text-slate-300 mt-0.5 leading-relaxed">{selectedAddress}</p>
            <p className="text-[10px] text-slate-400 mt-1 font-mono">
              Latitude: {selectedCoords[0].toFixed(5)}, Longitude: {selectedCoords[1].toFixed(5)} (Click anywhere on map to reposition)
            </p>
          </div>
        </div>

        <div className="flex justify-end gap-2 pt-2">
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="primary" icon={Check} onClick={handleConfirm}>
            Confirm Address
          </Button>
        </div>
      </div>
    </Modal>
  );
};

/**
 * Hospital Branches & Regional Network Map
 */
export const HospitalBranchesMap = ({ branches = [] }) => {
  const [activeBranch, setActiveBranch] = useState(branches[0] || null);

  return (
    <div className="space-y-4">
      <div className="h-96 w-full rounded-2xl overflow-hidden border border-slate-200/80 dark:border-slate-800 shadow-sm relative z-0">
        <MapContainer
          center={activeBranch ? [activeBranch.coordinates.lat, activeBranch.coordinates.lng] : [41.8931, -87.6243]}
          zoom={12}
          scrollWheelZoom={true}
          style={{ height: '100%', width: '100%' }}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          {activeBranch && (
            <ChangeView center={[activeBranch.coordinates.lat, activeBranch.coordinates.lng]} zoom={13} />
          )}

          {branches.map((branch) => (
            <Marker
              key={branch.id}
              position={[branch.coordinates.lat, branch.coordinates.lng]}
              icon={hospitalIcon}
              eventHandlers={{
                click: () => setActiveBranch(branch),
              }}
            >
              <Popup>
                <div className="p-1 max-w-xs">
                  <div className="flex items-center gap-1.5 text-emerald-600 font-bold text-xs mb-1">
                    <Building2 className="w-3.5 h-3.5" />
                    <span>{branch.name}</span>
                  </div>
                  <p className="text-[11px] text-slate-600 dark:text-slate-300">{branch.address}</p>
                  <div className="mt-2 pt-2 border-t border-slate-100 flex justify-between text-[10px] text-slate-500">
                    <span>Available Beds: <strong className="text-emerald-600">{branch.availableBeds}</strong> / {branch.totalBeds}</span>
                    <span>{branch.emergency24x7 ? '🚨 24x7 ER' : 'Standard'}</span>
                  </div>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>

      {/* Branch Cards List */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {branches.map((branch) => {
          const isSelected = activeBranch?.id === branch.id;
          return (
            <div
              key={branch.id}
              onClick={() => setActiveBranch(branch)}
              className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                isSelected
                  ? 'bg-emerald-50/50 dark:bg-emerald-950/20 border-emerald-500 shadow-md'
                  : 'glass-card glass-card-hover'
              }`}
            >
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-[10px] uppercase font-bold tracking-wider text-emerald-600 dark:text-emerald-400">
                    {branch.type}
                  </span>
                  <h4 className="font-bold text-slate-900 dark:text-white text-sm mt-0.5">
                    {branch.name}
                  </h4>
                </div>
                {branch.emergency24x7 && (
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-100 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300">
                    24/7 ER
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 shrink-0 text-slate-400" />
                <span className="truncate">{branch.address}</span>
              </p>
              <div className="mt-3 pt-3 border-t border-slate-100 dark:border-slate-800 grid grid-cols-2 gap-2 text-xs">
                <div>
                  <p className="text-[10px] text-slate-400">Available Beds</p>
                  <p className="font-bold text-slate-800 dark:text-slate-200">
                    {branch.availableBeds} <span className="text-slate-400 font-normal">/ {branch.totalBeds}</span>
                  </p>
                </div>
                <div>
                  <p className="text-[10px] text-slate-400">Emergency Phone</p>
                  <p className="font-semibold text-emerald-600 dark:text-emerald-400 text-xs">{branch.phone}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
