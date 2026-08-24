import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { MapPin, Upload, User, Heart, Shield, Phone, Mail, AlertCircle, Calendar } from 'lucide-react';
import { Modal, Button, Input, Select } from '../../components/common/UIComponents';
import { LocationPickerModal } from '../../components/maps/MapComponents';
import { patientSchema } from '../../utils/validators';

export const PatientFormModal = ({ isOpen, onClose, onSubmitPatient, initialData = null }) => {
  const [isMapPickerOpen, setIsMapPickerOpen] = useState(false);
  const [patientCoords, setPatientCoords] = useState(initialData?.coordinates || { lat: 41.8781, lng: -87.6298 });

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(patientSchema),
    defaultValues: {
      name: '',
      age: '',
      gender: 'Male',
      bloodGroup: 'O+',
      phone: '',
      email: '',
      address: '',
      emergencyName: '',
      emergencyPhone: '',
      emergencyRel: 'Spouse',
      insuranceProvider: 'Blue Cross Shield',
      insurancePolicy: '',
      medicalHistory: '',
    },
  });

  const currentAddress = watch('address');

  useEffect(() => {
    if (initialData) {
      reset({
        name: initialData.name || '',
        age: initialData.age || '',
        gender: initialData.gender || 'Male',
        bloodGroup: initialData.bloodGroup || 'O+',
        phone: initialData.phone || '',
        email: initialData.email || '',
        address: initialData.address || '',
        emergencyName: initialData.emergencyContact?.name || '',
        emergencyPhone: initialData.emergencyContact?.phone || '',
        emergencyRel: initialData.emergencyContact?.relationship || 'Spouse',
        insuranceProvider: initialData.insurance?.provider || '',
        insurancePolicy: initialData.insurance?.policyNumber || '',
        medicalHistory: initialData.medicalHistory?.join(', ') || '',
      });
      if (initialData.coordinates) {
        setPatientCoords(initialData.coordinates);
      }
    } else {
      reset({
        name: '',
        age: '',
        gender: 'Male',
        bloodGroup: 'O+',
        phone: '',
        email: '',
        address: '742 Evergreen Terrace, Springfield, IL',
        emergencyName: '',
        emergencyPhone: '',
        emergencyRel: 'Spouse',
        insuranceProvider: 'Blue Cross Shield',
        insurancePolicy: '',
        medicalHistory: 'None',
      });
    }
  }, [initialData, reset, isOpen]);

  const handleFormSubmit = async (data) => {
    const formattedPatient = {
      name: data.name,
      age: Number(data.age),
      gender: data.gender,
      bloodGroup: data.bloodGroup,
      phone: data.phone,
      email: data.email,
      address: data.address,
      coordinates: patientCoords,
      emergencyContact: {
        name: data.emergencyName,
        phone: data.emergencyPhone,
        relationship: data.emergencyRel,
      },
      insurance: {
        provider: data.insuranceProvider || 'Direct Pay',
        policyNumber: data.insurancePolicy || 'N/A',
        coveragePercentage: 80,
      },
      medicalHistory: data.medicalHistory
        ? data.medicalHistory.split(',').map((s) => s.trim())
        : ['None recorded'],
    };

    await onSubmitPatient(formattedPatient);
    onClose();
  };

  const handleLocationPicked = (loc) => {
    setValue('address', loc.address, { shouldValidate: true });
    setPatientCoords(loc.coordinates);
  };

  return (
    <>
      <Modal
        isOpen={isOpen}
        onClose={onClose}
        title={initialData ? 'Edit Patient Demographics' : 'Register New Patient'}
        maxWidth="max-w-3xl"
      >
        <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-6">
          {/* Personal Information */}
          <div>
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
              1. Personal Details & Demographics
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="md:col-span-2">
                <Input
                  label="Full Name *"
                  icon={User}
                  placeholder="e.g. Eleanor Vance"
                  {...register('name')}
                  error={errors.name?.message}
                />
              </div>
              <Input
                label="Age (Years) *"
                type="number"
                placeholder="42"
                {...register('age')}
                error={errors.age?.message}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-3">
              <Select label="Gender *" {...register('gender')} error={errors.gender?.message}>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </Select>

              <Select label="Blood Group *" {...register('bloodGroup')} error={errors.bloodGroup?.message}>
                <option value="A+">A+ (Positive)</option>
                <option value="A-">A- (Negative)</option>
                <option value="B+">B+ (Positive)</option>
                <option value="B-">B- (Negative)</option>
                <option value="AB+">AB+ (Positive)</option>
                <option value="AB-">AB- (Negative)</option>
                <option value="O+">O+ (Positive)</option>
                <option value="O-">O- (Negative)</option>
              </Select>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-3">
              <Input
                label="Mobile Phone *"
                icon={Phone}
                placeholder="+1 (555) 000-0000"
                {...register('phone')}
                error={errors.phone?.message}
              />
              <Input
                label="Email Address *"
                icon={Mail}
                type="email"
                placeholder="patient@example.com"
                {...register('email')}
                error={errors.email?.message}
              />
            </div>
          </div>

          {/* OpenStreetMap Address Picker */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                2. Residential Address & Map Coordinates
              </h4>
              <button
                type="button"
                onClick={() => setIsMapPickerOpen(true)}
                className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:underline flex items-center gap-1"
              >
                <MapPin className="w-3.5 h-3.5" /> Pick from OpenStreetMap
              </button>
            </div>

            <div className="flex gap-2">
              <div className="flex-1">
                <Input
                  icon={MapPin}
                  placeholder="Street Address, City, State, ZIP"
                  {...register('address')}
                  error={errors.address?.message}
                />
              </div>
              <Button
                type="button"
                variant="secondary"
                onClick={() => setIsMapPickerOpen(true)}
                icon={MapPin}
              >
                Map
              </Button>
            </div>
            <p className="text-[10px] text-slate-400 mt-1">
              Coordinates: Lat {patientCoords.lat.toFixed(4)}, Lng {patientCoords.lng.toFixed(4)} (Used for emergency routing & branch assignment)
            </p>
          </div>

          {/* Emergency Contact */}
          <div>
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
              3. Emergency Contact Person
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Input
                label="Contact Name *"
                placeholder="e.g. Arthur Vance"
                {...register('emergencyName')}
                error={errors.emergencyName?.message}
              />
              <Input
                label="Relationship *"
                placeholder="e.g. Spouse / Parent"
                {...register('emergencyRel')}
                error={errors.emergencyRel?.message}
              />
              <Input
                label="Contact Phone *"
                icon={Phone}
                placeholder="+1 (555) 000-0000"
                {...register('emergencyPhone')}
                error={errors.emergencyPhone?.message}
              />
            </div>
          </div>

          {/* Insurance & Medical History */}
          <div>
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
              4. Insurance & Clinical History
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Insurance Provider"
                icon={Shield}
                placeholder="e.g. Blue Cross Shield"
                {...register('insuranceProvider')}
              />
              <Input
                label="Policy Number"
                placeholder="e.g. BCS-994821"
                {...register('insurancePolicy')}
              />
            </div>
            <div className="mt-3">
              <Input
                label="Known Medical Conditions / Allergies (Comma separated)"
                placeholder="e.g. Hypertension, Penicillin Allergy, Asthma"
                {...register('medicalHistory')}
              />
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-4 border-t border-slate-100 dark:border-slate-800">
            <Button type="button" variant="secondary" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" loading={isSubmitting}>
              {initialData ? 'Save Changes' : 'Register Patient'}
            </Button>
          </div>
        </form>
      </Modal>

      {/* Embedded OpenStreetMap Location Picker */}
      <LocationPickerModal
        isOpen={isMapPickerOpen}
        onClose={() => setIsMapPickerOpen(false)}
        onSelectLocation={handleLocationPicked}
        initialAddress={currentAddress}
      />
    </>
  );
};
