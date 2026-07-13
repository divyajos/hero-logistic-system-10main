import React, { useState, useEffect } from 'react';
import {
  ChevronRight, ArrowLeft, Save, Plus, FileText, CheckCircle2, AlertTriangle,
  Upload, Eye, Trash2, Shield, Truck, Calendar, Sparkles, User, Info, Lock
} from 'lucide-react';

const AddDriverDashboard = ({ onSave, onCancel, existingDrivers = [], driverToEdit = null }) => {
  // 1. Form State
  const [form, setForm] = useState({
    // Personal Info
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&fit=crop&q=60',
    firstName: '',
    lastName: '',
    employeeId: '', // Will auto-generate on load
    dob: '',
    gender: 'Male',
    nationality: 'Australian',
    phone: '',
    email: '',
    emergencyName: '',
    emergencyPhone: '',
    address: '',
    city: '',
    state: '',
    postalCode: '',
    country: 'Australia',
    
    // Employment Info
    role: 'Driver',
    employmentType: 'Full Time',
    branch: 'Sydney',
    reportsTo: 'Sarah Mitchell',
    joiningDate: new Date().toISOString().split('T')[0],
    status: 'Available',
    shift: 'Morning',
    category: 'Heavy Rig',

    // Licence Info
    licenceType: 'HR (Heavy Rigid)',
    licenceNo: '',
    licenceState: 'NSW',
    issueDate: '',
    expiryDate: '',
    licenceClass: 'Class HR',
    
    // Payroll Info
    payType: 'Daily',
    payRate: '350.00',
    bankName: 'Commonwealth Bank',
    accountNumber: '',
    bsb: '',
    taxNumber: '',
    superFund: 'AustralianSuper',

    // Vehicle Preferences
    preferredVehicle: 'Volvo FH16',
    preferredRoutes: 'Sydney - Melbourne',
    preferredRegions: 'East Coast',
    maxDistance: '1000',
    dangerousGoods: 'No',
    heavyVehicle: 'Yes',

    // Availability
    availableFrom: '',
    workingDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    preferredShift: 'Morning',
    weeklyHours: '38',
    maxHours: '45',
    restDays: '2',

    // Account Info
    username: '',
    password: '',
    confirmPassword: '',
    sendCredentials: true,

    // Notes
    notes: '',
    comments: ''
  });

  // 2. Validation Errors State
  const [errors, setErrors] = useState({});

  // 3. Simulated Files Upload State
  const [files, setFiles] = useState({
    licenceDoc: { name: '', progress: 0, status: 'idle' },
    medicalCert: { name: '', progress: 0, status: 'idle' },
    policeVerify: { name: '', progress: 0, status: 'idle' },
    backgroundCheck: { name: '', progress: 0, status: 'idle' },
    drugAlcoholCert: { name: '', progress: 0, status: 'idle' },
    firstAidCert: { name: '', progress: 0, status: 'idle' },
    trainingCert: { name: '', progress: 0, status: 'idle' },
    otherDoc: { name: '', progress: 0, status: 'idle' }
  });

  // Load existing driver data for editing, or auto-generate unique Employee ID on load
  useEffect(() => {
    if (driverToEdit) {
      const nameParts = (driverToEdit.name || '').split(' ');
      const fName = nameParts[0] || '';
      const lName = nameParts.slice(1).join(' ') || '';
      
      setForm(prev => ({
        ...prev,
        avatar: driverToEdit.img || prev.avatar,
        firstName: fName,
        lastName: lName,
        employeeId: driverToEdit.id || '',
        phone: driverToEdit.phone || '',
        email: driverToEdit.email || '',
        branch: driverToEdit.branch || 'Sydney',
        role: driverToEdit.role || 'Driver',
        employmentType: driverToEdit.employmentType || 'Full Time',
        startDate: driverToEdit.startDate || '2023-01-01',
        licenceNo: driverToEdit.licenceNo || '',
        licenceType: driverToEdit.licenceType || 'HR (Heavy Rigid)',
      }));
    } else {
      let nextId = 9;
      let autoId = `DRV00${nextId}`;
      while (existingDrivers.some(d => d.id === autoId)) {
        nextId++;
        autoId = nextId < 10 ? `DRV00${nextId}` : `DRV0${nextId}`;
      }
      setForm(prev => ({ ...prev, employeeId: autoId }));
    }
  }, [driverToEdit, existingDrivers]);

  // Handler for text inputs
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    // Clear errors inline
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  // Handler for multi-checkbox working days
  const handleDayToggle = (day) => {
    setForm(prev => {
      const days = prev.workingDays.includes(day)
        ? prev.workingDays.filter(d => d !== day)
        : [...prev.workingDays, day];
      return { ...prev, workingDays: days };
    });
  };

  // Mock File Upload Simulator
  const simulateUpload = (field, fileName) => {
    setFiles(prev => ({
      ...prev,
      [field]: { name: fileName, progress: 0, status: 'uploading' }
    }));

    let percent = 0;
    const interval = setInterval(() => {
      percent += 20;
      setFiles(prev => ({
        ...prev,
        [field]: {
          ...prev[field],
          progress: percent
        }
      }));

      if (percent >= 100) {
        clearInterval(interval);
        setFiles(prev => ({
          ...prev,
          [field]: {
            ...prev[field],
            status: 'success'
          }
        }));
      }
    }, 150);
  };

  // Check if Licence is expiring within 30 days
  const getLicenceExpiryWarning = () => {
    if (!form.expiryDate) return false;
    const today = new Date();
    const expiry = new Date(form.expiryDate);
    const diffTime = expiry - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 && diffDays <= 30;
  };

  // Age Calculator
  const calculateAge = (dobString) => {
    if (!dobString) return 30;
    const dob = new Date(dobString);
    const today = new Date();
    let age = today.getFullYear() - dob.getFullYear();
    const m = today.getMonth() - dob.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < dob.getDate())) {
      age--;
    }
    return age > 0 ? age : 30;
  };

  // Form Validation
  const validateForm = () => {
    const tempErrors = {};
    
    // Personal Required Info
    if (!form.firstName.trim()) tempErrors.firstName = 'First Name is required';
    if (!form.lastName.trim()) tempErrors.lastName = 'Last Name is required';
    if (!form.employeeId.trim()) tempErrors.employeeId = 'Employee ID is required';
    if (!form.dob) tempErrors.dob = 'Date of Birth is required';
    if (!form.phone.trim()) tempErrors.phone = 'Phone Number is required';
    if (!form.email.trim()) tempErrors.email = 'Email Address is required';
    if (!form.emergencyName.trim()) tempErrors.emergencyName = 'Emergency contact is required';
    if (!form.emergencyPhone.trim()) tempErrors.emergencyPhone = 'Emergency contact phone is required';
    if (!form.address.trim()) tempErrors.address = 'Residential Address is required';
    if (!form.city.trim()) tempErrors.city = 'City is required';
    if (!form.state.trim()) tempErrors.state = 'State is required';
    if (!form.postalCode.trim()) tempErrors.postalCode = 'Postal Code is required';
    
    // Employment & Licence Required Info
    if (!form.branch.trim()) tempErrors.branch = 'Branch location is required';
    if (!form.joiningDate) tempErrors.joiningDate = 'Joining Date is required';
    if (!form.licenceNo.trim()) tempErrors.licenceNo = 'Licence Number is required';
    if (!form.expiryDate) tempErrors.expiryDate = 'Licence Expiry is required';

    // Email format check
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      tempErrors.email = 'Invalid email address format';
    }

    // Phone format check
    if (form.phone && !/^\+?[0-9\s-]{8,15}$/.test(form.phone)) {
      tempErrors.phone = 'Invalid phone number format';
    }

    // Unique Checks
    if (!driverToEdit && existingDrivers.some(d => d.id.toLowerCase() === form.employeeId.trim().toLowerCase())) {
      tempErrors.employeeId = 'Employee ID already exists in the system';
    }
    if (existingDrivers.some(d => d.id !== form.employeeId && d.licenceNo && d.licenceNo.toLowerCase() === form.licenceNo.trim().toLowerCase())) {
      tempErrors.licenceNo = 'Licence Number already exists in the system';
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  // Save Actions
  const handleSave = (e) => {
    e.preventDefault();
    if (!validateForm()) {
      alert('Please correct all validation errors highlighted in red before saving.');
      return;
    }

    // Calculate uploaded compliance percentage
    const totalFiles = Object.keys(files).length;
    const uploadedFilesCount = Object.values(files).filter(f => f.status === 'success').length;
    const compliancePct = Math.round((uploadedFilesCount / totalFiles) * 100) || 85;

    const newDriver = {
      ...form,
      id: form.employeeId,
      name: `${form.firstName} ${form.lastName}`,
      age: calculateAge(form.dob),
      licenceType: `${form.licenceType}\n${form.licenceNo}`,
      compliance: compliancePct >= 90 ? `Compliant\n${compliancePct}%` : `1 Expiring\n${compliancePct}%`,
      assignment: '—\nNot assigned',
      img: form.avatar
    };

    onSave(newDriver);
  };

  const handleSaveAsDraft = () => {
    // Saves draft with status Draft, ignoring validations except for name/ID
    if (!form.firstName.trim()) {
      alert('First Name is required to save as a draft.');
      return;
    }
    const draftDriver = {
      ...form,
      id: form.employeeId || 'DRV_DRAFT',
      name: `${form.firstName} ${form.lastName || '(Draft)'}`,
      status: 'Unavailable',
      employmentType: form.employmentType || 'Full Time',
      licenceType: form.licenceType || 'Pending',
      assignment: '—\nDraft Status',
      compliance: 'Pending\n0%',
      img: form.avatar
    };
    onSave(draftDriver);
  };

  return (
    <div className="p-4 sm:p-6 min-h-screen bg-[#F8FAFC]">
      
      {/* Top Header / Breadcrumbs */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 text-[11px] font-medium border-b border-gray-200 pb-4">
        <div className="flex items-center text-gray-500 mb-4 sm:mb-0">
          <span className="hover:text-gray-900 cursor-pointer" onClick={onCancel}>Home</span>
          <ChevronRight size={12} className="mx-2" />
          <span className="hover:text-gray-900 cursor-pointer" onClick={onCancel}>Drivers</span>
          <ChevronRight size={12} className="mx-2" />
          <span className="hover:text-gray-900 cursor-pointer" onClick={onCancel}>Drivers List</span>
          <ChevronRight size={12} className="mx-2" />
          <span className="text-gray-900 font-bold">{driverToEdit ? 'Edit Driver' : 'Add Driver'}</span>
        </div>
        <button className="flex items-center gap-1.5 text-gray-600 hover:text-gray-900 font-semibold cursor-pointer">
          <Info size={14} /> Guide & Compliance
        </button>
      </div>

      {/* Page Title & Core Actions Row */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-4 mb-6">
        <div>
          <h1 className="text-[22px] font-bold text-gray-900 mb-1">{driverToEdit ? 'Edit Driver Profile' : 'Add New Driver'}</h1>
          <p className="text-gray-500 text-[10px]">{driverToEdit ? 'Update driver profile by modifying the fields below.' : 'Create a new driver profile by entering all required information.'}</p>
        </div>
        <div className="flex items-center gap-2 self-stretch sm:self-auto">
          <button 
            type="button"
            onClick={onCancel}
            className="px-4 py-2 bg-white border border-gray-300 rounded-lg text-[10.5px] font-bold text-gray-700 hover:bg-gray-50 shadow-sm transition-colors cursor-pointer"
          >
            Cancel
          </button>
          <button 
            type="button"
            onClick={handleSaveAsDraft}
            className="px-4 py-2 bg-white border border-indigo-250 rounded-lg text-[10.5px] font-bold text-[#6B21A8] hover:bg-purple-50 shadow-sm transition-colors cursor-pointer"
          >
            Save as Draft
          </button>
          <button 
            type="button"
            onClick={handleSave}
            className="px-4 py-2 bg-[#6B21A8] hover:bg-[#581c87] text-white rounded-lg text-[10.5px] font-bold shadow-sm transition-colors flex items-center gap-1.5 cursor-pointer"
            style={{ color: '#ffffff' }}
          >
            <Save size={12} style={{ color: '#ffffff' }} /> Save Driver
          </button>
        </div>
      </div>

      {/* Expiry Alert Warning Banner */}
      {getLicenceExpiryWarning() && (
        <div className="mb-6 bg-amber-50 border border-amber-250 rounded-xl p-4 flex gap-3 text-amber-900 shadow-xs">
          <AlertTriangle className="text-amber-600 shrink-0" size={18} />
          <div>
            <span className="text-[11px] font-black block leading-snug">Licence Expiry Warning</span>
            <p className="text-[10px] text-amber-800 font-semibold mt-0.5">The entered Licence Expiry date is within 30 days. This driver will trigger regulatory compliance notifications soon.</p>
          </div>
        </div>
      )}

      {/* Main Forms Cards */}
      <form onSubmit={handleSave} className="space-y-6">
        
        {/* SECTION 1 - PERSONAL INFORMATION */}
        <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm space-y-4">
          <h3 className="text-xs font-bold text-gray-900 border-b border-gray-100 pb-2">1. Personal Information</h3>
          
          <div className="flex flex-col md:flex-row gap-6">
            {/* Avatar upload */}
            <div className="shrink-0 flex flex-col items-center gap-3">
              <span className="text-[10px] text-gray-500 font-bold uppercase">Profile Photo</span>
              <div className="relative w-24 h-24 rounded-full border border-gray-200 overflow-hidden bg-slate-50">
                <img src={form.avatar} alt="Avatar" className="w-full h-full object-cover" />
              </div>
              <input
                type="text"
                name="avatar"
                value={form.avatar}
                onChange={handleChange}
                placeholder="Image URL"
                className="w-32 text-center text-[9px] font-medium border border-gray-200 rounded p-1 bg-gray-50 focus:outline-none"
              />
            </div>

            {/* Fields Grid */}
            <div className="flex-grow grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <div>
                <label className="text-[10px] font-extrabold text-gray-500 block mb-1 uppercase">First Name *</label>
                <input
                  type="text"
                  name="firstName"
                  value={form.firstName}
                  onChange={handleChange}
                  className={`w-full p-2 bg-gray-50 border ${errors.firstName ? 'border-red-500' : 'border-gray-300'} rounded-lg text-xs font-bold focus:outline-none focus:bg-white`}
                />
                {errors.firstName && <span className="text-red-500 text-[9px] font-bold block mt-1">{errors.firstName}</span>}
              </div>

              <div>
                <label className="text-[10px] font-extrabold text-gray-500 block mb-1 uppercase">Last Name *</label>
                <input
                  type="text"
                  name="lastName"
                  value={form.lastName}
                  onChange={handleChange}
                  className={`w-full p-2 bg-gray-50 border ${errors.lastName ? 'border-red-500' : 'border-gray-300'} rounded-lg text-xs font-bold focus:outline-none focus:bg-white`}
                />
                {errors.lastName && <span className="text-red-500 text-[9px] font-bold block mt-1">{errors.lastName}</span>}
              </div>

              <div>
                <label className="text-[10px] font-extrabold text-gray-500 block mb-1 uppercase font-black">Employee ID * (Manual edit option)</label>
                <input
                  type="text"
                  name="employeeId"
                  value={form.employeeId}
                  onChange={handleChange}
                  disabled={!!driverToEdit}
                  className={`w-full p-2 bg-gray-50 border ${errors.employeeId ? 'border-red-500' : 'border-gray-300'} rounded-lg text-xs font-bold focus:outline-none focus:bg-white ${driverToEdit ? 'opacity-70 cursor-not-allowed' : ''}`}
                />
                {errors.employeeId && <span className="text-red-500 text-[9px] font-bold block mt-1">{errors.employeeId}</span>}
              </div>

              <div>
                <label className="text-[10px] font-extrabold text-gray-500 block mb-1 uppercase">Date of Birth *</label>
                <input
                  type="date"
                  name="dob"
                  value={form.dob}
                  onChange={handleChange}
                  className={`w-full p-2 bg-gray-50 border ${errors.dob ? 'border-red-500' : 'border-gray-300'} rounded-lg text-xs font-bold focus:outline-none focus:bg-white`}
                />
                {errors.dob && <span className="text-red-500 text-[9px] font-bold block mt-1">{errors.dob}</span>}
              </div>

              <div>
                <label className="text-[10px] font-extrabold text-gray-500 block mb-1 uppercase">Gender *</label>
                <select
                  name="gender"
                  value={form.gender}
                  onChange={handleChange}
                  className="w-full p-2 bg-gray-50 border border-gray-300 rounded-lg text-xs font-bold focus:outline-none focus:bg-white cursor-pointer"
                >
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <label className="text-[10px] font-extrabold text-gray-500 block mb-1 uppercase">Nationality</label>
                <input
                  type="text"
                  name="nationality"
                  value={form.nationality}
                  onChange={handleChange}
                  className="w-full p-2 bg-gray-50 border border-gray-300 rounded-lg text-xs font-bold focus:outline-none focus:bg-white"
                />
              </div>

              <div>
                <label className="text-[10px] font-extrabold text-gray-500 block mb-1 uppercase">Phone Number *</label>
                <input
                  type="text"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="e.g. 0412345678"
                  className={`w-full p-2 bg-gray-50 border ${errors.phone ? 'border-red-500' : 'border-gray-300'} rounded-lg text-xs font-bold focus:outline-none focus:bg-white`}
                />
                {errors.phone && <span className="text-red-500 text-[9px] font-bold block mt-1">{errors.phone}</span>}
              </div>

              <div>
                <label className="text-[10px] font-extrabold text-gray-500 block mb-1 uppercase">Email Address *</label>
                <input
                  type="text"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="e.g. email@domain.com"
                  className={`w-full p-2 bg-gray-50 border ${errors.email ? 'border-red-500' : 'border-gray-300'} rounded-lg text-xs font-bold focus:outline-none focus:bg-white`}
                />
                {errors.email && <span className="text-red-500 text-[9px] font-bold block mt-1">{errors.email}</span>}
              </div>

              <div>
                <label className="text-[10px] font-extrabold text-gray-500 block mb-1 uppercase">Emergency Contact Name *</label>
                <input
                  type="text"
                  name="emergencyName"
                  value={form.emergencyName}
                  onChange={handleChange}
                  className={`w-full p-2 bg-gray-50 border ${errors.emergencyName ? 'border-red-500' : 'border-gray-300'} rounded-lg text-xs font-bold focus:outline-none focus:bg-white`}
                />
                {errors.emergencyName && <span className="text-red-500 text-[9px] font-bold block mt-1">{errors.emergencyName}</span>}
              </div>

              <div>
                <label className="text-[10px] font-extrabold text-gray-500 block mb-1 uppercase">Emergency Contact Number *</label>
                <input
                  type="text"
                  name="emergencyPhone"
                  value={form.emergencyPhone}
                  onChange={handleChange}
                  className={`w-full p-2 bg-gray-50 border ${errors.emergencyPhone ? 'border-red-500' : 'border-gray-300'} rounded-lg text-xs font-bold focus:outline-none focus:bg-white`}
                />
                {errors.emergencyPhone && <span className="text-red-500 text-[9px] font-bold block mt-1">{errors.emergencyPhone}</span>}
              </div>

              <div className="sm:col-span-2">
                <label className="text-[10px] font-extrabold text-gray-500 block mb-1 uppercase">Residential Address *</label>
                <input
                  type="text"
                  name="address"
                  value={form.address}
                  onChange={handleChange}
                  className={`w-full p-2 bg-gray-50 border ${errors.address ? 'border-red-500' : 'border-gray-300'} rounded-lg text-xs font-bold focus:outline-none focus:bg-white`}
                />
                {errors.address && <span className="text-red-500 text-[9px] font-bold block mt-1">{errors.address}</span>}
              </div>

              <div>
                <label className="text-[10px] font-extrabold text-gray-500 block mb-1 uppercase">City *</label>
                <input
                  type="text"
                  name="city"
                  value={form.city}
                  onChange={handleChange}
                  className={`w-full p-2 bg-gray-50 border ${errors.city ? 'border-red-500' : 'border-gray-300'} rounded-lg text-xs font-bold focus:outline-none focus:bg-white`}
                />
                {errors.city && <span className="text-red-500 text-[9px] font-bold block mt-1">{errors.city}</span>}
              </div>

              <div>
                <label className="text-[10px] font-extrabold text-gray-500 block mb-1 uppercase">State *</label>
                <input
                  type="text"
                  name="state"
                  value={form.state}
                  onChange={handleChange}
                  className={`w-full p-2 bg-gray-50 border ${errors.state ? 'border-red-500' : 'border-gray-300'} rounded-lg text-xs font-bold focus:outline-none focus:bg-white`}
                />
                {errors.state && <span className="text-red-500 text-[9px] font-bold block mt-1">{errors.state}</span>}
              </div>

              <div>
                <label className="text-[10px] font-extrabold text-gray-500 block mb-1 uppercase">Postal Code *</label>
                <input
                  type="text"
                  name="postalCode"
                  value={form.postalCode}
                  onChange={handleChange}
                  className={`w-full p-2 bg-gray-50 border ${errors.postalCode ? 'border-red-500' : 'border-gray-300'} rounded-lg text-xs font-bold focus:outline-none focus:bg-white`}
                />
                {errors.postalCode && <span className="text-red-500 text-[9px] font-bold block mt-1">{errors.postalCode}</span>}
              </div>
            </div>
          </div>
        </div>

        {/* SECTION 2 - EMPLOYMENT INFORMATION */}
        <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm space-y-4">
          <h3 className="text-xs font-bold text-gray-900 border-b border-gray-100 pb-2">2. Employment Information</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="text-[10px] font-extrabold text-gray-500 block mb-1 uppercase">Driver Role *</label>
              <input
                type="text"
                name="role"
                value={form.role}
                onChange={handleChange}
                className="w-full p-2 bg-gray-50 border border-gray-300 rounded-lg text-xs font-bold focus:outline-none focus:bg-white"
              />
            </div>

            <div>
              <label className="text-[10px] font-extrabold text-gray-500 block mb-1 uppercase">Employment Type</label>
              <select
                name="employmentType"
                value={form.employmentType}
                onChange={handleChange}
                className="w-full p-2 bg-gray-50 border border-gray-300 rounded-lg text-xs font-bold focus:outline-none focus:bg-white cursor-pointer"
              >
                <option value="Full Time">Full Time</option>
                <option value="Part Time">Part Time</option>
                <option value="Casual">Casual</option>
                <option value="Contractor">Contractor</option>
              </select>
            </div>

            <div>
              <label className="text-[10px] font-extrabold text-gray-500 block mb-1 uppercase">Branch *</label>
              <select
                name="branch"
                value={form.branch}
                onChange={handleChange}
                className="w-full p-2 bg-gray-50 border border-gray-300 rounded-lg text-xs font-bold focus:outline-none focus:bg-white cursor-pointer"
              >
                <option value="Sydney">Sydney</option>
                <option value="Melbourne">Melbourne</option>
                <option value="Brisbane">Brisbane</option>
                <option value="Adelaide">Adelaide</option>
                <option value="Perth">Perth</option>
              </select>
            </div>

            <div>
              <label className="text-[10px] font-extrabold text-gray-500 block mb-1 uppercase">Reports To</label>
              <input
                type="text"
                name="reportsTo"
                value={form.reportsTo}
                onChange={handleChange}
                className="w-full p-2 bg-gray-50 border border-gray-300 rounded-lg text-xs font-bold focus:outline-none focus:bg-white"
              />
            </div>

            <div>
              <label className="text-[10px] font-extrabold text-gray-500 block mb-1 uppercase">Joining Date *</label>
              <input
                type="date"
                name="joiningDate"
                value={form.joiningDate}
                onChange={handleChange}
                className="w-full p-2 bg-gray-50 border border-gray-300 rounded-lg text-xs font-bold focus:outline-none focus:bg-white"
              />
            </div>

            <div>
              <label className="text-[10px] font-extrabold text-gray-500 block mb-1 uppercase">Driver Status</label>
              <select
                name="status"
                value={form.status}
                onChange={handleChange}
                className="w-full p-2 bg-gray-50 border border-gray-300 rounded-lg text-xs font-bold focus:outline-none focus:bg-white cursor-pointer"
              >
                <option value="Available">Available</option>
                <option value="On Duty">On Duty</option>
                <option value="Off Duty">Off Duty</option>
                <option value="On Leave">On Leave</option>
                <option value="Unavailable">Unavailable</option>
              </select>
            </div>

            <div>
              <label className="text-[10px] font-extrabold text-gray-500 block mb-1 uppercase">Shift</label>
              <input
                type="text"
                name="shift"
                value={form.shift}
                onChange={handleChange}
                className="w-full p-2 bg-gray-50 border border-gray-300 rounded-lg text-xs font-bold focus:outline-none focus:bg-white"
              />
            </div>

            <div>
              <label className="text-[10px] font-extrabold text-gray-500 block mb-1 uppercase">Driver Category</label>
              <input
                type="text"
                name="category"
                value={form.category}
                onChange={handleChange}
                className="w-full p-2 bg-gray-50 border border-gray-300 rounded-lg text-xs font-bold focus:outline-none focus:bg-white"
              />
            </div>
          </div>
        </div>

        {/* SECTION 3 - LICENCE INFORMATION */}
        <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm space-y-4">
          <h3 className="text-xs font-bold text-gray-900 border-b border-gray-100 pb-2">3. Licence Information</h3>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <label className="text-[10px] font-extrabold text-gray-500 block mb-1 uppercase">Licence Type *</label>
              <select
                name="licenceType"
                value={form.licenceType}
                onChange={handleChange}
                className="w-full p-2 bg-gray-50 border border-gray-300 rounded-lg text-xs font-bold focus:outline-none focus:bg-white cursor-pointer"
              >
                <option value="HR (Heavy Rigid)">HR (Heavy Rigid)</option>
                <option value="HC (Heavy Combination)">HC (Heavy Combination)</option>
                <option value="MC (Multi Combination)">MC (Multi Combination)</option>
                <option value="MR (Medium Rigid)">MR (Medium Rigid)</option>
                <option value="LR (Light Rigid)">LR (Light Rigid)</option>
              </select>
            </div>

            <div>
              <label className="text-[10px] font-extrabold text-gray-500 block mb-1 uppercase">Licence Number *</label>
              <input
                type="text"
                name="licenceNo"
                value={form.licenceNo}
                onChange={handleChange}
                className={`w-full p-2 bg-gray-50 border ${errors.licenceNo ? 'border-red-500' : 'border-gray-300'} rounded-lg text-xs font-bold focus:outline-none focus:bg-white`}
              />
              {errors.licenceNo && <span className="text-red-500 text-[9px] font-bold block mt-1">{errors.licenceNo}</span>}
            </div>

            <div>
              <label className="text-[10px] font-extrabold text-gray-500 block mb-1 uppercase">Licence State *</label>
              <select
                name="licenceState"
                value={form.licenceState}
                onChange={handleChange}
                className="w-full p-2 bg-gray-50 border border-gray-300 rounded-lg text-xs font-bold focus:outline-none focus:bg-white cursor-pointer"
              >
                <option value="NSW">NSW</option>
                <option value="VIC">VIC</option>
                <option value="QLD">QLD</option>
                <option value="WA">WA</option>
                <option value="SA">SA</option>
                <option value="TAS">TAS</option>
              </select>
            </div>

            <div>
              <label className="text-[10px] font-extrabold text-gray-500 block mb-1 uppercase">Issue Date *</label>
              <input
                type="date"
                name="issueDate"
                value={form.issueDate}
                onChange={handleChange}
                className="w-full p-2 bg-gray-50 border border-gray-300 rounded-lg text-xs font-bold focus:outline-none focus:bg-white"
              />
            </div>

            <div>
              <label className="text-[10px] font-extrabold text-gray-500 block mb-1 uppercase">Expiry Date *</label>
              <input
                type="date"
                name="expiryDate"
                value={form.expiryDate}
                onChange={handleChange}
                className={`w-full p-2 bg-gray-50 border ${errors.expiryDate ? 'border-red-500' : 'border-gray-300'} rounded-lg text-xs font-bold focus:outline-none focus:bg-white`}
              />
              {errors.expiryDate && <span className="text-red-500 text-[9px] font-bold block mt-1">{errors.expiryDate}</span>}
            </div>

            <div>
              <label className="text-[10px] font-extrabold text-gray-500 block mb-1 uppercase">Licence Class</label>
              <input
                type="text"
                name="licenceClass"
                value={form.licenceClass}
                onChange={handleChange}
                className="w-full p-2 bg-gray-50 border border-gray-300 rounded-lg text-xs font-bold focus:outline-none focus:bg-white"
              />
            </div>
          </div>

          {/* Licence Doc Upload Drag & Drop */}
          <div className="pt-3">
            <span className="text-[10px] font-extrabold text-gray-500 block mb-2 uppercase">Licence Document Upload</span>
            <div 
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                const file = e.dataTransfer.files[0];
                if (file) simulateUpload('licenceDoc', file.name);
              }}
              className="border-2 border-dashed border-gray-300 hover:border-indigo-400 rounded-xl p-4 bg-gray-50/50 flex flex-col items-center justify-center cursor-pointer transition-colors"
            >
              <Upload className="text-gray-400 mb-2" size={24} />
              <span className="text-[10px] font-bold text-gray-700">Drag and drop file here, or click to browse</span>
              <span className="text-[8px] text-gray-400 font-bold mt-1">Supports PDF, PNG, JPG up to 10MB</span>
              <input 
                type="file" 
                onChange={(e) => {
                  const file = e.target.files[0];
                  if (file) simulateUpload('licenceDoc', file.name);
                }}
                className="hidden" 
                id="licenceFile"
              />
              <label htmlFor="licenceFile" className="mt-3 px-3 py-1 bg-white border border-gray-300 rounded-lg text-[9px] font-bold text-gray-700 hover:bg-gray-50 cursor-pointer shadow-xs">Browse File</label>
            </div>

            {/* Upload Progress Status */}
            {files.licenceDoc.name && (
              <div className="mt-3 bg-gray-50 border border-gray-200 rounded-lg p-2.5 flex items-center justify-between text-[10px]">
                <div className="flex items-center gap-2 flex-1">
                  <FileText className="text-gray-400 shrink-0" size={14} />
                  <div className="flex-1 min-w-0">
                    <span className="font-extrabold text-gray-800 truncate block">{files.licenceDoc.name}</span>
                    <div className="w-full bg-gray-200 h-1.5 rounded-full overflow-hidden mt-1 max-w-[200px]">
                      <div className="h-full bg-indigo-600 rounded-full" style={{ width: `${files.licenceDoc.progress}%` }}></div>
                    </div>
                  </div>
                </div>
                <div className="shrink-0 flex items-center gap-2 font-bold">
                  <span>{files.licenceDoc.progress}%</span>
                  {files.licenceDoc.status === 'success' && <CheckCircle2 className="text-green-500" size={14} />}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* SECTION 4 - COMPLIANCE DOCUMENTS */}
        <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm space-y-4">
          <h3 className="text-xs font-bold text-gray-900 border-b border-gray-100 pb-2">4. Compliance Documents</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            
            {/* List of uploads */}
            {[
              { label: 'Medical Certificate', key: 'medicalCert' },
              { label: 'Police Verification', key: 'policeVerify' },
              { label: 'Background Check', key: 'backgroundCheck' },
              { label: 'Drug & Alcohol Certificate', key: 'drugAlcoholCert' },
              { label: 'First Aid Certificate', key: 'firstAidCert' },
              { label: 'Training Certificate', key: 'trainingCert' },
              { label: 'Other Documents', key: 'otherDoc' }
            ].map((doc) => (
              <div key={doc.key} className="border border-gray-200 rounded-xl p-3 bg-gray-50/50 flex flex-col justify-between shadow-xs">
                <span className="text-[10px] font-extrabold text-gray-600 block mb-2">{doc.label}</span>
                
                {files[doc.key].name ? (
                  <div className="space-y-1.5 text-[9px]">
                    <span className="font-extrabold text-indigo-700 block truncate">{files[doc.key].name}</span>
                    <div className="flex items-center justify-between text-gray-500 font-bold">
                      <span>{files[doc.key].progress}% Uploaded</span>
                      {files[doc.key].status === 'success' && <CheckCircle2 className="text-green-500" size={12} />}
                    </div>
                  </div>
                ) : (
                  <div>
                    <input 
                      type="file" 
                      id={doc.key} 
                      onChange={(e) => {
                        const file = e.target.files[0];
                        if (file) simulateUpload(doc.key, file.name);
                      }} 
                      className="hidden" 
                    />
                    <label 
                      htmlFor={doc.key} 
                      className="w-full py-1.5 bg-white border border-dashed border-gray-300 hover:border-indigo-400 rounded-lg text-[9px] font-bold text-gray-500 flex items-center justify-center gap-1 cursor-pointer transition-colors shadow-xs"
                    >
                      <Upload size={10} /> Upload
                    </label>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* SECTION 5 - PAYROLL INFORMATION */}
        <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm space-y-4">
          <h3 className="text-xs font-bold text-gray-900 border-b border-gray-100 pb-2">5. Payroll Information</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="text-[10px] font-extrabold text-gray-500 block mb-1 uppercase">Pay Type</label>
              <select
                name="payType"
                value={form.payType}
                onChange={handleChange}
                className="w-full p-2 bg-gray-50 border border-gray-300 rounded-lg text-xs font-bold focus:outline-none focus:bg-white cursor-pointer"
              >
                <option value="Daily">Daily</option>
                <option value="Weekly">Weekly</option>
                <option value="Monthly">Monthly</option>
                <option value="Per Load">Per Load</option>
                <option value="Hourly">Hourly</option>
              </select>
            </div>

            <div>
              <label className="text-[10px] font-extrabold text-gray-500 block mb-1 uppercase">Pay Rate ($)</label>
              <input
                type="text"
                name="payRate"
                value={form.payRate}
                onChange={handleChange}
                className="w-full p-2 bg-gray-50 border border-gray-300 rounded-lg text-xs font-bold focus:outline-none focus:bg-white"
              />
            </div>

            <div>
              <label className="text-[10px] font-extrabold text-gray-500 block mb-1 uppercase">Bank Name</label>
              <input
                type="text"
                name="bankName"
                value={form.bankName}
                onChange={handleChange}
                className="w-full p-2 bg-gray-50 border border-gray-300 rounded-lg text-xs font-bold focus:outline-none focus:bg-white"
              />
            </div>

            <div>
              <label className="text-[10px] font-extrabold text-gray-500 block mb-1 uppercase">Account Number</label>
              <input
                type="text"
                name="accountNumber"
                value={form.accountNumber}
                onChange={handleChange}
                className="w-full p-2 bg-gray-50 border border-gray-300 rounded-lg text-xs font-bold focus:outline-none focus:bg-white"
              />
            </div>

            <div>
              <label className="text-[10px] font-extrabold text-gray-500 block mb-1 uppercase">BSB / IFSC</label>
              <input
                type="text"
                name="bsb"
                value={form.bsb}
                onChange={handleChange}
                className="w-full p-2 bg-gray-50 border border-gray-300 rounded-lg text-xs font-bold focus:outline-none focus:bg-white"
              />
            </div>

            <div>
              <label className="text-[10px] font-extrabold text-gray-500 block mb-1 uppercase">Tax Number</label>
              <input
                type="text"
                name="taxNumber"
                value={form.taxNumber}
                onChange={handleChange}
                className="w-full p-2 bg-gray-50 border border-gray-300 rounded-lg text-xs font-bold focus:outline-none focus:bg-white"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="text-[10px] font-extrabold text-gray-500 block mb-1 uppercase">Superannuation Fund</label>
              <input
                type="text"
                name="superFund"
                value={form.superFund}
                onChange={handleChange}
                className="w-full p-2 bg-gray-50 border border-gray-300 rounded-lg text-xs font-bold focus:outline-none focus:bg-white"
              />
            </div>
          </div>
        </div>

        {/* SECTION 6 - VEHICLE PREFERENCES */}
        <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm space-y-4">
          <h3 className="text-xs font-bold text-gray-900 border-b border-gray-100 pb-2">6. Vehicle Preferences</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <label className="text-[10px] font-extrabold text-gray-500 block mb-1 uppercase">Preferred Vehicle</label>
              <input
                type="text"
                name="preferredVehicle"
                value={form.preferredVehicle}
                onChange={handleChange}
                className="w-full p-2 bg-gray-50 border border-gray-300 rounded-lg text-xs font-bold focus:outline-none focus:bg-white"
              />
            </div>

            <div>
              <label className="text-[10px] font-extrabold text-gray-500 block mb-1 uppercase">Preferred Routes</label>
              <input
                type="text"
                name="preferredRoutes"
                value={form.preferredRoutes}
                onChange={handleChange}
                className="w-full p-2 bg-gray-50 border border-gray-300 rounded-lg text-xs font-bold focus:outline-none focus:bg-white"
              />
            </div>

            <div>
              <label className="text-[10px] font-extrabold text-gray-500 block mb-1 uppercase">Preferred Regions</label>
              <input
                type="text"
                name="preferredRegions"
                value={form.preferredRegions}
                onChange={handleChange}
                className="w-full p-2 bg-gray-50 border border-gray-300 rounded-lg text-xs font-bold focus:outline-none focus:bg-white"
              />
            </div>

            <div>
              <label className="text-[10px] font-extrabold text-gray-500 block mb-1 uppercase">Maximum Distance per Trip (km)</label>
              <input
                type="text"
                name="maxDistance"
                value={form.maxDistance}
                onChange={handleChange}
                className="w-full p-2 bg-gray-50 border border-gray-300 rounded-lg text-xs font-bold focus:outline-none focus:bg-white"
              />
            </div>

            <div>
              <label className="text-[10px] font-extrabold text-gray-500 block mb-1 uppercase">Dangerous Goods Certified</label>
              <select
                name="dangerousGoods"
                value={form.dangerousGoods}
                onChange={handleChange}
                className="w-full p-2 bg-gray-50 border border-gray-300 rounded-lg text-xs font-bold focus:outline-none focus:bg-white cursor-pointer"
              >
                <option value="Yes">Yes</option>
                <option value="No">No</option>
              </select>
            </div>

            <div>
              <label className="text-[10px] font-extrabold text-gray-500 block mb-1 uppercase">Heavy Vehicle Certified</label>
              <select
                name="heavyVehicle"
                value={form.heavyVehicle}
                onChange={handleChange}
                className="w-full p-2 bg-gray-50 border border-gray-300 rounded-lg text-xs font-bold focus:outline-none focus:bg-white cursor-pointer"
              >
                <option value="Yes">Yes</option>
                <option value="No">No</option>
              </select>
            </div>
          </div>
        </div>

        {/* SECTION 7 - AVAILABILITY */}
        <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm space-y-4">
          <h3 className="text-xs font-bold text-gray-900 border-b border-gray-100 pb-2">7. Availability</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <label className="text-[10px] font-extrabold text-gray-500 block mb-1 uppercase">Available From</label>
              <input
                type="date"
                name="availableFrom"
                value={form.availableFrom}
                onChange={handleChange}
                className="w-full p-2 bg-gray-50 border border-gray-300 rounded-lg text-xs font-bold focus:outline-none focus:bg-white"
              />
            </div>

            <div>
              <label className="text-[10px] font-extrabold text-gray-500 block mb-1 uppercase">Preferred Shift</label>
              <select
                name="preferredShift"
                value={form.preferredShift}
                onChange={handleChange}
                className="w-full p-2 bg-gray-50 border border-gray-300 rounded-lg text-xs font-bold focus:outline-none cursor-pointer"
              >
                <option value="Morning">Morning</option>
                <option value="Afternoon">Afternoon</option>
                <option value="Night">Night</option>
              </select>
            </div>

            <div>
              <label className="text-[10px] font-extrabold text-gray-500 block mb-1 uppercase">Weekly Hours Limit</label>
              <input
                type="number"
                name="weeklyHours"
                value={form.weeklyHours}
                onChange={handleChange}
                className="w-full p-2 bg-gray-50 border border-gray-300 rounded-lg text-xs font-bold focus:outline-none focus:bg-white"
              />
            </div>

            <div>
              <label className="text-[10px] font-extrabold text-gray-500 block mb-1 uppercase">Max Working Hours/Day</label>
              <input
                type="number"
                name="maxHours"
                value={form.maxHours}
                onChange={handleChange}
                className="w-full p-2 bg-gray-50 border border-gray-300 rounded-lg text-xs font-bold focus:outline-none focus:bg-white"
              />
            </div>

            <div>
              <label className="text-[10px] font-extrabold text-gray-500 block mb-1 uppercase">Rest Days / Week</label>
              <input
                type="text"
                name="restDays"
                value={form.restDays}
                onChange={handleChange}
                className="w-full p-2 bg-gray-50 border border-gray-300 rounded-lg text-xs font-bold focus:outline-none focus:bg-white"
              />
            </div>

            {/* Working Days Checkboxes */}
            <div className="sm:col-span-2">
              <span className="text-[10px] font-extrabold text-gray-500 block mb-2 uppercase">Working Days</span>
              <div className="flex flex-wrap gap-2.5">
                {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map((day) => (
                  <label key={day} className="flex items-center gap-1.5 text-[10px] font-bold text-gray-700 bg-gray-50 border border-gray-250 px-2.5 py-1.5 rounded-lg cursor-pointer hover:bg-gray-100 transition-colors">
                    <input
                      type="checkbox"
                      checked={form.workingDays.includes(day)}
                      onChange={() => handleDayToggle(day)}
                      className="rounded border-gray-300 text-[#6B21A8] focus:ring-[#6B21A8]"
                    />
                    {day.substring(0, 3)}
                  </label>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* SECTION 8 - ACCOUNT INFORMATION */}
        <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm space-y-4">
          <h3 className="text-xs font-bold text-gray-900 border-b border-gray-100 pb-2">8. Account Information</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <label className="text-[10px] font-extrabold text-gray-500 block mb-1 uppercase">Username</label>
              <input
                type="text"
                name="username"
                value={form.username}
                onChange={handleChange}
                placeholder="e.g. mthompson"
                className="w-full p-2 bg-gray-50 border border-gray-300 rounded-lg text-xs font-bold focus:outline-none focus:bg-white"
              />
            </div>

            <div>
              <label className="text-[10px] font-extrabold text-gray-500 block mb-1 uppercase">Password</label>
              <div className="relative">
                <input
                  type="password"
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  className="w-full p-2 bg-gray-50 border border-gray-300 rounded-lg text-xs font-bold focus:outline-none focus:bg-white pr-8"
                />
                <Lock className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400" size={12} />
              </div>
            </div>

            <div>
              <label className="text-[10px] font-extrabold text-gray-500 block mb-1 uppercase">Confirm Password</label>
              <input
                type="password"
                name="confirmPassword"
                value={form.confirmPassword}
                onChange={handleChange}
                className="w-full p-2 bg-gray-50 border border-gray-300 rounded-lg text-xs font-bold focus:outline-none focus:bg-white"
              />
            </div>

            <div className="sm:col-span-3">
              <label className="flex items-center gap-2 text-[10px] font-bold text-gray-700 cursor-pointer">
                <input
                  type="checkbox"
                  name="sendCredentials"
                  checked={form.sendCredentials}
                  onChange={handleChange}
                  className="rounded border-gray-300 text-[#6B21A8] focus:ring-[#6B21A8]"
                />
                Send login credentials to driver's email address
              </label>
            </div>
          </div>
        </div>

        {/* SECTION 9 - NOTES */}
        <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm space-y-4">
          <h3 className="text-xs font-bold text-gray-900 border-b border-gray-100 pb-2">9. Notes & Comments</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-[10px] font-extrabold text-gray-500 block mb-1 uppercase">Driver Notes</label>
              <textarea
                name="notes"
                value={form.notes}
                onChange={handleChange}
                rows="3"
                className="w-full p-2 bg-gray-50 border border-gray-300 rounded-lg text-xs font-bold focus:outline-none focus:bg-white"
              ></textarea>
            </div>

            <div>
              <label className="text-[10px] font-extrabold text-gray-500 block mb-1 uppercase">Internal Comments</label>
              <textarea
                name="comments"
                value={form.comments}
                onChange={handleChange}
                rows="3"
                className="w-full p-2 bg-gray-50 border border-gray-300 rounded-lg text-xs font-bold focus:outline-none focus:bg-white"
              ></textarea>
            </div>
          </div>
        </div>

      </form>
    </div>
  );
};

export default AddDriverDashboard;
