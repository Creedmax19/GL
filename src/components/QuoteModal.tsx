import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Package, MapPin, Calendar, User, Mail, Phone, MessageSquare } from 'lucide-react';

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: 'de' | 'en';
  serviceType?: string;
}

const QuoteModal: React.FC<QuoteModalProps> = ({ isOpen, onClose, language, serviceType: initialServiceType = '' }) => {
  const [formData, setFormData] = useState({
    customerName: '',
    customerEmail: '',
    customerPhone: '',
    serviceType: initialServiceType,
    location: '',
    preferredDate: '',
    // Additional fields for other services
    pickupAddress: '',
    deliveryAddress: '',
    packageWeight: '',
    packageDimensions: '',
    notes: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);

  const serviceTypes = [
    { id: 'moving', name: 'Moving Services', icon: '🏠' },
    { id: 'logistics', name: 'Logistics Solutions', icon: '📦' },
    { id: 'food', name: 'Food Delivery', icon: '🍕' },
    { id: 'cleaning', name: 'Cleaning Services', icon: '✨' }
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Prepare the data to submit
    const submissionData = formData.serviceType === 'cleaning' 
      ? {
          serviceType: formData.serviceType,
          customerName: formData.customerName,
          customerEmail: formData.customerEmail,
          customerPhone: formData.customerPhone,
          location: formData.location,
          preferredDate: formData.preferredDate,
          notes: formData.notes
        }
      : formData; // Original data for other services
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    console.log('Quote submitted:', submissionData);
    setIsSubmitting(false);
    onClose();
    
    // Reset form
    setFormData({
      customerName: '',
      customerEmail: '',
      customerPhone: '',
      serviceType: '',
      location: '',
      preferredDate: '',
      pickupAddress: '',
      deliveryAddress: '',
      packageWeight: '',
      packageDimensions: '',
      notes: ''
    });
    setCurrentStep(1);
  };

  const nextStep = () => setCurrentStep(prev => Math.min(prev + 1, 3));
  const prevStep = () => setCurrentStep(prev => Math.max(prev - 1, 1));

  const isStepValid = () => {
    if (formData.serviceType === 'cleaning') {
      // For cleaning services, only require location and date
      if (currentStep === 1) return formData.customerName && formData.customerEmail && formData.serviceType;
      if (currentStep === 2) return formData.location && formData.preferredDate;
      return true;
    }
    
    // For other services, use the original validation
    switch (currentStep) {
      case 1:
        return formData.customerName && formData.customerEmail && formData.serviceType;
      case 2:
        return formData.pickupAddress && formData.deliveryAddress;
      case 3:
        return true; // Optional step
      default:
        return false;
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            className="relative w-full max-w-2xl bg-slate-800 rounded-2xl border border-slate-700 shadow-2xl overflow-hidden"
            initial={{ opacity: 0, scale: 0.8, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 50 }}
            transition={{ type: "spring", duration: 0.5 }}
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-emerald-500 to-lime-500 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-white">Get Your Carbon-Neutral Quote</h2>
                  <p className="text-emerald-100">Step {currentStep} of 3</p>
                </div>
                <button
                  onClick={onClose}
                  className="w-10 h-10 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors"
                >
                  <X className="w-5 h-5 text-white" />
                </button>
              </div>

              {/* Progress Bar */}
              <div className="mt-4 w-full bg-white/20 rounded-full h-2">
                <motion.div
                  className="bg-white rounded-full h-2"
                  initial={{ width: '33%' }}
                  animate={{ width: `${(currentStep / 3) * 100}%` }}
                  transition={{ duration: 0.3 }}
                />
              </div>
            </div>

            <form onSubmit={handleSubmit} className="p-6">
              <AnimatePresence mode="wait">
                {/* Step 1: Personal Info & Service Type */}
                {currentStep === 1 && (
                  <motion.div
                    key="step1"
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -50 }}
                    className="space-y-6"
                  >
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-white mb-2">
                          <User className="w-4 h-4 inline mr-2" />
                          Full Name *
                        </label>
                        <input
                          type="text"
                          value={formData.customerName}
                          onChange={(e) => setFormData(prev => ({ ...prev, customerName: e.target.value }))}
                          className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:border-emerald-500 focus:outline-none transition-colors"
                          placeholder="Enter your full name"
                          required
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-white mb-2">
                          <Mail className="w-4 h-4 inline mr-2" />
                          Email Address *
                        </label>
                        <input
                          type="email"
                          value={formData.customerEmail}
                          onChange={(e) => setFormData(prev => ({ ...prev, customerEmail: e.target.value }))}
                          className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:border-emerald-500 focus:outline-none transition-colors"
                          placeholder="Enter your email"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-white mb-2">
                        <Phone className="w-4 h-4 inline mr-2" />
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        value={formData.customerPhone}
                        onChange={(e) => setFormData(prev => ({ ...prev, customerPhone: e.target.value }))}
                        className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:border-emerald-500 focus:outline-none transition-colors"
                        placeholder="Enter your phone number"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-white mb-4">
                        Select Service Type *
                      </label>
                      <div className="grid md:grid-cols-2 gap-3">
                        {serviceTypes.map((service) => (
                          <button
                            key={service.id}
                            type="button"
                            onClick={() => setFormData(prev => ({ ...prev, serviceType: service.id }))}
                            className={`p-4 rounded-lg border transition-all duration-300 text-left ${
                              formData.serviceType === service.id
                                ? 'border-emerald-500 bg-emerald-500/10 text-emerald-400'
                                : 'border-slate-600 bg-slate-700 text-slate-300 hover:border-slate-500'
                            }`}
                          >
                            <div className="flex items-center gap-3">
                              <span className="text-2xl">{service.icon}</span>
                              <span className="font-medium">{service.name}</span>
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Step 2: Service-Specific Details */}
                {currentStep === 2 && (
                  <motion.div
                    key="step2"
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -50 }}
                    className="space-y-6"
                  >
                    {formData.serviceType === 'cleaning' ? (
                      // Simplified form for cleaning services
                      <>
                        <div>
                          <label className="block text-sm font-medium text-white mb-2">
                            <MapPin className="w-4 h-4 inline mr-2" />
                            Location *
                          </label>
                          <input
                            type="text"
                            value={formData.location}
                            onChange={(e) => setFormData(prev => ({ ...prev, location: e.target.value }))}
                            className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:border-emerald-500 focus:outline-none transition-colors"
                            placeholder="Enter location address"
                            required
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-white mb-2">
                            <Calendar className="w-4 h-4 inline mr-2" />
                            Preferred Date *
                          </label>
                          <input
                            type="date"
                            value={formData.preferredDate}
                            onChange={(e) => setFormData(prev => ({ ...prev, preferredDate: e.target.value }))}
                            className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white focus:border-emerald-500 focus:outline-none transition-colors"
                            min={new Date().toISOString().split('T')[0]}
                            required
                          />
                        </div>
                      </>
                    ) : (
                      // Original form for other services
                      <>
                        <div>
                          <label className="block text-sm font-medium text-white mb-2">
                            <MapPin className="w-4 h-4 inline mr-2" />
                            Pickup Address *
                          </label>
                          <input
                            type="text"
                            value={formData.pickupAddress}
                            onChange={(e) => setFormData(prev => ({ ...prev, pickupAddress: e.target.value }))}
                            className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:border-emerald-500 focus:outline-none transition-colors"
                            placeholder="Enter pickup address"
                            required
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-white mb-2">
                            <MapPin className="w-4 h-4 inline mr-2" />
                            Delivery Address *
                          </label>
                          <input
                            type="text"
                            value={formData.deliveryAddress}
                            onChange={(e) => setFormData(prev => ({ ...prev, deliveryAddress: e.target.value }))}
                            className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:border-emerald-500 focus:outline-none transition-colors"
                            placeholder="Enter delivery address"
                            required
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-white mb-2">
                            <Calendar className="w-4 h-4 inline mr-2" />
                            Preferred Date
                          </label>
                          <input
                            type="date"
                            value={formData.preferredDate}
                            onChange={(e) => setFormData(prev => ({ ...prev, preferredDate: e.target.value }))}
                            className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white focus:border-emerald-500 focus:outline-none transition-colors"
                            min={new Date().toISOString().split('T')[0]}
                          />
                        </div>
                      </>
                    )}
                  </motion.div>
                )}

                {/* Step 3: Package Details & Notes */}
                {currentStep === 3 && (
                  <motion.div
                    key="step3"
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -50 }}
                    className="space-y-6 min-h-[400px] flex flex-col"
                  >
                    <div className="flex-1 space-y-6">
                      {formData.serviceType !== 'cleaning' && (
                        <div className="grid md:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-white mb-2">
                              <Package className="w-4 h-4 inline mr-2" />
                              Package Weight (lbs)
                            </label>
                            <input
                              type="number"
                              value={formData.packageWeight}
                              onChange={(e) => setFormData(prev => ({ ...prev, packageWeight: e.target.value }))}
                              className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:border-emerald-500 focus:outline-none transition-colors"
                              placeholder="Enter weight"
                              min="0"
                            />
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-white mb-2">
                              <Package className="w-4 h-4 inline mr-2" />
                              Dimensions (L x W x H)
                            </label>
                            <input
                              type="text"
                              value={formData.packageDimensions}
                              onChange={(e) => setFormData(prev => ({ ...prev, packageDimensions: e.target.value }))}
                              className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:border-emerald-500 focus:outline-none transition-colors"
                              placeholder="e.g., 12 x 8 x 6 inches"
                            />
                          </div>
                        </div>
                      )}

                      <div className="space-y-6">
                        <div>
                          <label className="block text-sm font-medium text-white mb-2">
                            <MessageSquare className="w-4 h-4 inline mr-2" />
                            Additional Notes
                          </label>
                          <textarea
                            value={formData.notes}
                            onChange={(e) => setFormData(prev => ({ ...prev, notes: e.target.value }))}
                            rows={4}
                            className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:border-emerald-500 focus:outline-none transition-colors resize-none"
                            placeholder="Any special instructions or requirements..."
                          />
                        </div>

                        {/* Eco Impact Preview */}
                        <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-lg p-4">
                          <h4 className="text-emerald-400 font-semibold mb-2">🌱 Estimated Environmental Impact</h4>
                          <div className="grid grid-cols-2 gap-4 text-sm">
                            <div>
                              <span className="text-slate-300">CO₂ Offset:</span>
                              <span className="text-white font-semibold ml-2">~0.5 tons</span>
                            </div>
                            <div>
                              <span className="text-slate-300">Trees Equivalent:</span>
                              <span className="text-white font-semibold ml-2">2 trees</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Footer Buttons */}
              <div className="flex justify-between items-center mt-8 pt-6 border-t border-slate-700">
                <button
                  type="button"
                  onClick={prevStep}
                  disabled={currentStep === 1}
                  className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                    currentStep === 1
                      ? 'bg-slate-700 text-slate-500 cursor-not-allowed'
                      : 'bg-slate-700 text-white hover:bg-slate-600'
                  }`}
                >
                  Previous
                </button>

                {currentStep < 3 ? (
                  <button
                    type="button"
                    onClick={nextStep}
                    disabled={!isStepValid()}
                    className={`px-8 py-3 rounded-lg font-semibold transition-all duration-300 ${
                      isStepValid()
                        ? 'bg-gradient-to-r from-emerald-500 to-lime-500 text-white hover:from-emerald-400 hover:to-lime-400'
                        : 'bg-slate-700 text-slate-500 cursor-not-allowed'
                    }`}
                  >
                    Next Step
                  </button>
                ) : (
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="px-8 py-3 bg-gradient-to-r from-emerald-500 to-lime-500 text-white font-semibold rounded-lg hover:from-emerald-400 hover:to-lime-400 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Submitting...
                      </>
                    ) : (
                      'Get My Quote'
                    )}
                  </button>
                )}
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default QuoteModal;