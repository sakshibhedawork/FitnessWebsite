'use client';

import { useState, useEffect } from 'react';
import { Calculator, TrendingUp, TrendingDown, Target, Activity } from 'lucide-react';

export default function BMICalculator() {
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [unit, setUnit] = useState('metric'); // metric or imperial
  const [bmi, setBmi] = useState<number | null>(null);
  const [status, setStatus] = useState('');
  const [statusColor, setStatusColor] = useState('');
  const [advice, setAdvice] = useState('');
  const [isCalculated, setIsCalculated] = useState(false);

  useEffect(() => {
    const calculateBMI = () => {
      if (!height || !weight) return;

      let heightInMeters: number;
      let weightInKg: number;

      if (unit === 'metric') {
        heightInMeters = parseFloat(height) / 100; // cm to meters
        weightInKg = parseFloat(weight);
      } else {
        // Imperial: height in inches, weight in pounds
        heightInMeters = (parseFloat(height) * 2.54) / 100; // inches to meters
        weightInKg = parseFloat(weight) * 0.453592; // pounds to kg
      }

      const bmiValue = weightInKg / (heightInMeters * heightInMeters);
      setBmi(parseFloat(bmiValue.toFixed(1)));
      setIsCalculated(true);

      // Determine status and advice
      if (bmiValue < 18.5) {
        setStatus('Underweight');
        setStatusColor('text-blue-600 bg-blue-100');
        setAdvice('Consider gaining weight through a balanced diet and strength training. Consult with our nutrition coach for a personalized plan.');
      } else if (bmiValue >= 18.5 && bmiValue < 25) {
        setStatus('Normal Weight');
        setStatusColor('text-green-600 bg-green-100');
        setAdvice('Great! You\'re in the healthy weight range. Maintain your current lifestyle with regular exercise and balanced nutrition.');
      } else if (bmiValue >= 25 && bmiValue < 30) {
        setStatus('Overweight');
        setStatusColor('text-yellow-600 bg-yellow-100');
        setAdvice('Consider a structured fitness plan combining cardio and strength training. Our trainers can help you reach your ideal weight.');
      } else {
        setStatus('Obese');
        setStatusColor('text-red-600 bg-red-100');
        setAdvice('We recommend consulting with our health professionals for a comprehensive weight management program tailored to your needs.');
      }
    };
    if (height && weight) {
      calculateBMI();
    }
  }, [height, weight, unit]);

  const resetCalculator = () => {
    setHeight('');
    setWeight('');
    setBmi(null);
    setStatus('');
    setIsCalculated(false);
  };

  const getStatusIcon = () => {
    if (!status) return <Calculator size={24} className="text-gray-400" />;
    
    switch (status) {
      case 'Underweight':
        return <TrendingDown size={24} className="text-blue-600" />;
      case 'Normal Weight':
        return <Target size={24} className="text-green-600" />;
      case 'Overweight':
        return <TrendingUp size={24} className="text-yellow-600" />;
      case 'Obese':
        return <Activity size={24} className="text-red-600" />;
      default:
        return <Calculator size={24} className="text-gray-400" />;
    }
  };

  const getBMIPosition = () => {
    if (!bmi) return 0;
    // Position the indicator on a scale from 15 to 35
    const minBMI = 15;
    const maxBMI = 35;
    const position = ((bmi - minBMI) / (maxBMI - minBMI)) * 100;
    return Math.max(0, Math.min(100, position));
  };

  return (
    <section className="py-20 bg-gradient-to-br from-gray-900 via-black to-gray-800">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            BMI <span className="text-red-500">Calculator</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Calculate your Body Mass Index and get personalized fitness recommendations 
            to help you achieve your health goals.
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          <div className="bg-gradient-to-r from-red-500 to-red-600 p-6">
            <div className="flex items-center justify-center">
              <Calculator size={32} className="text-white mr-3" />
              <h3 className="text-2xl font-bold text-white">Health Assessment Tool</h3>
            </div>
          </div>

          <div className="p-8">
            {/* Unit Selector */}
            <div className="flex justify-center mb-8">
              <div className="bg-gray-100 rounded-lg p-1 flex">
                <button
                  onClick={() => setUnit('metric')}
                  className={`px-6 py-2 rounded-md font-semibold transition-all duration-300 ${
                    unit === 'metric'
                      ? 'bg-red-500 text-white shadow-md'
                      : 'text-gray-600 hover:text-red-500'
                  }`}
                >
                  Metric
                </button>
                <button
                  onClick={() => setUnit('imperial')}
                  className={`px-6 py-2 rounded-md font-semibold transition-all duration-300 ${
                    unit === 'imperial'
                      ? 'bg-red-500 text-white shadow-md'
                      : 'text-gray-600 hover:text-red-500'
                  }`}
                >
                  Imperial
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Input Section */}
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Height {unit === 'metric' ? '(cm)' : '(inches)'}
                  </label>
                  <input
                    type="number"
                    value={height}
                    onChange={(e) => setHeight(e.target.value)}
                    placeholder={unit === 'metric' ? 'e.g., 175' : 'e.g., 69'}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-red-500 focus:outline-none transition-colors text-lg text-black font-medium placeholder-black"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Weight {unit === 'metric' ? '(kg)' : '(lbs)'}
                  </label>
                  <input
                    type="number"
                    value={weight}
                    onChange={(e) => setWeight(e.target.value)}
                    placeholder={unit === 'metric' ? 'e.g., 70' : 'e.g., 154'}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-red-500 focus:outline-none transition-colors text-lg text-black font-medium placeholder-black"
                  />
                </div>

                <button
                  onClick={resetCalculator}
                  className="w-full bg-gray-200 hover:bg-gray-300 text-gray-700 py-3 px-6 rounded-lg font-semibold transition-colors duration-300"
                >
                  Reset Calculator
                </button>
              </div>

              {/* Results Section */}
              <div className="space-y-6">
                {isCalculated && bmi && (
                  <>
                    {/* BMI Result */}
                    <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-6 text-center">
                      <div className="flex items-center justify-center mb-4">
                        {getStatusIcon()}
                        <span className="ml-2 text-lg font-semibold text-gray-700">Your BMI</span>
                      </div>
                      
                      <div className="text-5xl font-bold text-gray-800 mb-2">{bmi}</div>
                      
                      <div className={`inline-block px-4 py-2 rounded-full font-bold text-sm ${statusColor}`}>
                        {status}
                      </div>
                    </div>

                    {/* BMI Scale */}
                    <div className="bg-gray-50 rounded-xl p-6">
                      <h4 className="font-semibold text-gray-700 mb-4 text-center">BMI Scale</h4>
                      
                      <div className="relative h-4 bg-gradient-to-r from-blue-400 via-green-400 via-yellow-400 to-red-400 rounded-full mb-4">
                        <div 
                          className="absolute top-0 w-3 h-3 bg-black rounded-full transform -translate-x-1/2 -translate-y-0.5 transition-all duration-500"
                          style={{ left: `${getBMIPosition()}%` }}
                        ></div>
                      </div>
                      
                      <div className="flex justify-between text-xs text-gray-600">
                        <span>15</span>
                        <span>18.5</span>
                        <span>25</span>
                        <span>30</span>
                        <span>35</span>
                      </div>
                      
                      <div className="flex justify-between text-xs text-gray-500 mt-2">
                        <span>Underweight</span>
                        <span>Normal</span>
                        <span>Overweight</span>
                        <span>Obese</span>
                      </div>
                    </div>

                    {/* Advice */}
                    <div className="bg-red-50 border border-red-200 rounded-xl p-6">
                      <h4 className="font-semibold text-red-800 mb-3 flex items-center">
                        <Target size={20} className="mr-2" />
                        Personalized Recommendation
                      </h4>
                      <p className="text-red-700 leading-relaxed">{advice}</p>
                    </div>
                  </>
                )}

                {!isCalculated && (
                  <div className="bg-gray-50 rounded-xl p-8 text-center">
                    <Calculator size={48} className="text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-500 text-lg">
                      Enter your height and weight to calculate your BMI
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* BMI Information */}
            <div className="mt-12 bg-gray-50 rounded-xl p-6">
              <h4 className="text-xl font-bold text-gray-800 mb-4 text-center">
                Understanding BMI Categories
              </h4>
              
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="text-center p-4 bg-blue-100 rounded-lg">
                  <TrendingDown size={32} className="text-blue-600 mx-auto mb-2" />
                  <div className="font-bold text-blue-800">Underweight</div>
                  <div className="text-sm text-blue-600">BMI &lt; 18.5</div>
                </div>
                
                <div className="text-center p-4 bg-green-100 rounded-lg">
                  <Target size={32} className="text-green-600 mx-auto mb-2" />
                  <div className="font-bold text-green-800">Normal Weight</div>
                  <div className="text-sm text-green-600">BMI 18.5-24.9</div>
                </div>
                
                <div className="text-center p-4 bg-yellow-100 rounded-lg">
                  <TrendingUp size={32} className="text-yellow-600 mx-auto mb-2" />
                  <div className="font-bold text-yellow-800">Overweight</div>
                  <div className="text-sm text-yellow-600">BMI 25-29.9</div>
                </div>
                
                <div className="text-center p-4 bg-red-100 rounded-lg">
                  <Activity size={32} className="text-red-600 mx-auto mb-2" />
                  <div className="font-bold text-red-800">Obese</div>
                  <div className="text-sm text-red-600">BMI ≥ 30</div>
                </div>
              </div>
            </div>

            {/* Call to Action */}
            {isCalculated && (
              <div className="mt-8 text-center">
                <p className="text-gray-600 mb-4">
                  Ready to take the next step in your fitness journey?
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <button className="bg-red-600 hover:bg-red-700 text-white py-3 px-8 rounded-lg font-semibold transition-colors duration-300">
                    Book Free Consultation
                  </button>
                  <button className="border-2 border-red-600 text-red-600 hover:bg-red-600 hover:text-white py-3 px-8 rounded-lg font-semibold transition-colors duration-300">
                    View Training Plans
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Disclaimer */}
        <div className="mt-8 text-center">
          <p className="text-sm text-gray-400">
            <strong>Disclaimer:</strong> BMI is a general indicator and may not reflect individual health status. 
            Consult with healthcare professionals for personalized advice.
          </p>
        </div>
      </div>
    </section>
  );
}
