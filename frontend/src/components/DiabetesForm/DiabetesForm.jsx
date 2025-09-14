import { useState } from 'react';
import { Container, Form, Button, Card, Row, Col, Alert, ProgressBar } from 'react-bootstrap';
import { FaHeartbeat, FaArrowRight, FaInfoCircle } from 'react-icons/fa';
import { BsDropletHalf } from 'react-icons/bs';

const DiabetesForm = () => {
    const resetForm = () => {
    setFormData({
      gender: '',
      age: '',
      hypertension: false,
      heart_disease: false,
      smoking_history: '',
      bmi: '',
      HbA1c_level: '',
      blood_glucose_level: ''
    });
    setPrediction(null);
    setCurrentStep(1);
    setError(null);
  };
  const [formData, setFormData] = useState({
    gender: '',
    age: '',
    hypertension: false,
    heart_disease: false,
    smoking_history: '',
    bmi: '',
    HbA1c_level: '',
    blood_glucose_level: ''
  });
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [currentStep, setCurrentStep] = useState(1);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch('http://127.0.0.1:5000/predict', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      });
      
      if (!response.ok) throw new Error('Prediction failed');
      
      const data = await response.json();
      setPrediction(data.prediction);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const nextStep = () => setCurrentStep(prev => prev + 1);
  const prevStep = () => setCurrentStep(prev => prev - 1);

  // Form validation
  const isStep1Valid = formData.gender && formData.age;
  const isStep2Valid = formData.bmi && formData.HbA1c_level;
  const isStep3Valid = formData.blood_glucose_level;

  // Custom styles
  const styles = {
    card: {
      border: 'none',
      borderRadius: '15px',
      boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)',
      overflow: 'hidden',
      marginTop: '8rem'
    },
    header: {
      backgroundColor: '#0a192f',
      color: 'white',
      padding: '1.5rem',
      position: 'relative'
    },
    logo: {
      position: 'absolute',
      right: '20px',
      top: '50%',
      transform: 'translateY(-50%)'
    },
    body: {
      padding: '2rem'
    },
    label: {
      fontWeight: '600',
      color: '#0a192f',
      marginBottom: '0.5rem'
    },
    input: {
      borderRadius: '10px',
      border: '2px solid #e9ecef',
      padding: '12px 15px',
      ':focus': {
        borderColor: '#64ffda',
        boxShadow: 'none'
      }
    },
    button: {
      backgroundColor: '#0a192f',
      border: 'none',
      padding: '12px 25px',
      fontWeight: '600',
      borderRadius: '10px',
      marginTop: '1rem',
      ':hover': {
        backgroundColor: '#112240',
        transform: 'translateY(-2px)'
      }
    },
    resultCard: {
      backgroundColor: prediction === 1 ? '#fff5f5' : '#f0fff4',
      border: `2px solid ${prediction === 1 ? '#ff6b6b' : '#38a169'}`,
      borderRadius: '10px',
      padding: '1.5rem',
      textAlign: 'center'
    },
    icon: {
      fontSize: '3rem',
      color: prediction === 1 ? '#ff6b6b' : '#38a169',
      marginBottom: '1rem'
    }
  };

  return (
    <Container className="my-5">
      <Card style={styles.card}>
        {/* Header with animated logo */}
        <Card.Header style={styles.header}>
          <h3 className="mb-0">Diabetes Risk Assessment</h3>
          <div style={styles.logo}>
            <div style={{ position: 'relative', display: 'inline-block' }}>
              <BsDropletHalf style={{ color: '#ff4d4d', fontSize: '2rem', animation: 'pulse 2s infinite' }} />
              <FaHeartbeat style={{ 
                position: 'absolute', 
                top: '50%', 
                left: '50%', 
                transform: 'translate(-50%, -50%)', 
                color: 'white', 
                fontSize: '1.2rem',
                animation: 'heartbeat 1.5s ease infinite'
              }} />
            </div>
          </div>
        </Card.Header>

        <Card.Body style={styles.body}>
          {/* Progress Bar */}
          <ProgressBar 
            now={(currentStep / 3) * 100} 
            style={{ height: '8px', marginBottom: '2rem', borderRadius: '10px' }}
            variant="info"
          />

          {error && <Alert variant="danger">{error}</Alert>}

          {prediction !== null ? (
            /* Results Display */
            <div style={styles.resultCard}>
              {prediction === 1 ? (
                <>
                  <FaHeartbeat style={styles.icon} />
                  <h4 style={{ color: '#ff6b6b' }}>Higher Risk Detected</h4>
                  <p>Our analysis indicates you may be at higher risk for diabetes. Please consult with a healthcare professional.</p>
                </>
              ) : (
                <>
                  <FaHeartbeat style={styles.icon} />
                  <h4 style={{ color: '#38a169' }}>Lower Risk Detected</h4>
                  <p>Our analysis indicates you're at lower risk for diabetes. Maintain healthy habits!</p>
                </>
              )}
              <Button 
                variant="outline-dark" 
                onClick={resetForm}  // Changed to use resetForm
                style={{ marginTop: '1rem' }}
            >
                Start New Assessment
            </Button>
            </div>
          ) : (
            /* Multi-step Form */
            <Form onSubmit={handleSubmit}>
              {currentStep === 1 && (
                <>
                  <h5 className="mb-4" style={{ color: '#0a192f' }}>Basic Information</h5>
                  <Form.Group className="mb-4">
                    <Form.Label style={styles.label}>Gender</Form.Label>
                    <Form.Select 
                      name="gender"
                      value={formData.gender}
                      onChange={handleChange}
                      required
                      style={styles.input}
                    >
                      <option value="">Select Gender</option>
                      <option value="1">Male</option>
                      <option value="0">Female</option>
                    </Form.Select>
                  </Form.Group>

                  <Form.Group className="mb-4">
                    <Form.Label style={styles.label}>Age</Form.Label>
                    <Form.Control
                      type="number"
                      name="age"
                      min="1"
                      max="120"
                      value={formData.age}
                      onChange={handleChange}
                      required
                      style={styles.input}
                      placeholder="Enter your age"
                    />
                  </Form.Group>

                  <div className="d-flex justify-content-between mt-4">
                    <div></div>
                    <Button 
                      onClick={nextStep}
                      disabled={!isStep1Valid}
                      style={styles.button}
                    >
                      Next <FaArrowRight className="ms-2" />
                    </Button>
                  </div>
                </>
              )}

              {currentStep === 2 && (
                <>
                  <h5 className="mb-4" style={{ color: '#0a192f' }}>Health Metrics</h5>
                  <Row>
                    <Col md={6}>
                      <Form.Group className="mb-4">
                        <Form.Label style={styles.label}>BMI (Body Mass Index)</Form.Label>
                        <Form.Control
                          type="number"
                          step="0.1"
                          name="bmi"
                          min="10"
                          max="50"
                          value={formData.bmi}
                          onChange={handleChange}
                          required
                          style={styles.input}
                          placeholder="e.g. 22.5"
                        />
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group className="mb-4">
                        <Form.Label style={styles.label}>HbA1c Level (%)</Form.Label>
                        <Form.Control
                          type="number"
                          step="0.1"
                          name="HbA1c_level"
                          min="3"
                          max="20"
                          value={formData.HbA1c_level}
                          onChange={handleChange}
                          required
                          style={styles.input}
                          placeholder="e.g. 5.7"
                        />
                      </Form.Group>
                    </Col>
                  </Row>

                  <Form.Group className="mb-4">
                    <Form.Label style={styles.label}>Blood Glucose Level (mg/dL)</Form.Label>
                    <Form.Control
                      type="number"
                      name="blood_glucose_level"
                      value={formData.blood_glucose_level}
                      onChange={handleChange}
                      required
                      style={styles.input}
                      placeholder="e.g. 120"
                    />
                  </Form.Group>

                  <div className="d-flex justify-content-between mt-4">
                    <Button 
                      variant="outline-secondary" 
                      onClick={prevStep}
                      style={{ ...styles.button, backgroundColor: 'transparent', border: '2px solid #0a192f', color: '#0a192f' }}
                    >
                      Back
                    </Button>
                    <Button 
                      onClick={nextStep}
                      disabled={!isStep2Valid}
                      style={styles.button}
                    >
                      Next <FaArrowRight className="ms-2" />
                    </Button>
                  </div>
                </>
              )}

              {currentStep === 3 && (
                <>
                  <h5 className="mb-4" style={{ color: '#0a192f' }}>Health History</h5>
                  <Form.Group className="mb-4">
                    <Form.Check
                      type="checkbox"
                      label="Hypertension"
                      name="hypertension"
                      checked={formData.hypertension}
                      onChange={handleChange}
                      id="hypertension"
                      style={styles.label}
                    />
                  </Form.Group>

                  <Form.Group className="mb-4">
                    <Form.Check
                      type="checkbox"
                      label="Heart Disease"
                      name="heart_disease"
                      checked={formData.heart_disease}
                      onChange={handleChange}
                      id="heart_disease"
                      style={styles.label}
                    />
                  </Form.Group>

                  <Form.Group className="mb-4">
                    <Form.Label style={styles.label}>Smoking History</Form.Label>
                    <Form.Select 
                      name="smoking_history"
                      value={formData.smoking_history}
                      onChange={handleChange}
                      required
                      style={styles.input}
                    >
                      <option value="">Select Smoking History</option>
                      <option value="4">Never Smoked</option>
                      <option value="3">Former Smoker</option>
                      <option value="1">Current Smoker</option>
                      <option value="0">Unknown</option>
                      <option value="5">Not Current</option>
                      <option value="2">Ever</option>
                    </Form.Select>
                  </Form.Group>

                  <div className="d-flex justify-content-between mt-4">
                    <Button 
                      variant="outline-secondary" 
                      onClick={prevStep}
                      style={{ ...styles.button, backgroundColor: 'transparent', border: '2px solid #0a192f', color: '#0a192f' }}
                    >
                      Back
                    </Button>
                    <Button 
                      type="submit"
                      disabled={!isStep3Valid || loading}
                      style={styles.button}
                    >
                      {loading ? 'Analyzing...' : 'Get My Results'}
                    </Button>
                  </div>
                </>
              )}
            </Form>
          )}

          {/* Keyframes for animations */}
          <style>
            {`
              @keyframes pulse {
                0% { transform: scale(1); }
                50% { transform: scale(1.1); }
                100% { transform: scale(1); }
              }
              @keyframes heartbeat {
                0% { transform: translate(-50%, -50%) scale(1); }
                25% { transform: translate(-50%, -50%) scale(1.1); }
                50% { transform: translate(-50%, -50%) scale(1); }
                75% { transform: translate(-50%, -50%) scale(1.1); }
                100% { transform: translate(-50%, -50%) scale(1); }
              }
            `}
          </style>
        </Card.Body>
      </Card>

      {/* Info Box */}
      <Card className="mt-4" style={{ border: 'none', boxShadow: '0 5px 15px rgba(0, 0, 0, 0.05)' }}>
        <Card.Body>
          <div className="d-flex align-items-center">
            <FaInfoCircle className="me-3" style={{ color: '#0a192f', fontSize: '1.5rem' }} />
            <div>
              <h6 style={{ color: '#0a192f' }}>About This Assessment</h6>
              <p className="mb-0" style={{ color: '#666', fontSize: '0.9rem' }}>
                This diabetes risk assessment uses machine learning to analyze your health metrics. 
                Results are not a medical diagnosis - please consult a doctor for professional advice.
              </p>
            </div>
          </div>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default DiabetesForm;