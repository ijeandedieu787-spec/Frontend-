import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Card, CardContent } from '../../components/ui/Card';
import { GraduationCap, Users, Building } from 'lucide-react';
import { authService } from '../../services/authService';

type Role = 'student' | 'school' | 'company';

export default function Register() {
  const navigate = useNavigate();
  const [role, setRole] = useState<Role>('student');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const formData = new FormData(e.target as HTMLFormElement);
      const userData: any = {
        firstName: formData.get('firstName'),
        lastName: formData.get('lastName'),
        email: formData.get('email'),
        password: formData.get('password'),
        phone: formData.get('phone'),
        role: role.toLowerCase()
      };

      // Add role-specific data
      if (role === 'student') {
        userData.studentId = formData.get('studentId');
        userData.department = formData.get('department');
        userData.yearOfStudy = formData.get('yearOfStudy');
        userData.schoolName = formData.get('schoolName');
      } else if (role === 'school') {
        userData.schoolName = formData.get('schoolName');
        userData.address = formData.get('address');
      } else if (role === 'company') {
        userData.companyName = formData.get('companyName');
        userData.address = formData.get('address');
      }

      await authService.register(userData);
      navigate('/login');
    } catch (error: any) {
      setError(error.error || 'Registration failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-blue-200">
      <div className="w-full max-w-xl">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900 tracking-tight">Join CompusLink</h2>
          <p className="text-gray-600 mt-2">Create your campus management account</p>
        </div>

        <Card>
          <CardContent className="p-8">
            <form onSubmit={handleRegister} className="space-y-6">
              
              <div className="space-y-3">
                <label className="block text-sm font-medium text-gray-700">I am a...</label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <button
                    type="button"
                    onClick={() => setRole('student')}
                    className={`flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all ${
                      role === 'student' ? 'border-primary-500 bg-primary-50 text-primary-700' : 'border-gray-200 text-gray-500 hover:border-gray-300'
                    }`}
                  >
                    <GraduationCap className="h-6 w-6 mb-2" />
                    <span className="font-medium text-sm">Student</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setRole('school')}
                    className={`flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all ${
                      role === 'school' ? 'border-primary-500 bg-primary-50 text-primary-700' : 'border-gray-200 text-gray-500 hover:border-gray-300'
                    }`}
                  >
                    <Users className="h-6 w-6 mb-2" />
                    <span className="font-medium text-sm">School</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setRole('company')}
                    className={`flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all ${
                      role === 'company' ? 'border-primary-500 bg-primary-50 text-primary-700' : 'border-gray-200 text-gray-500 hover:border-gray-300'
                    }`}
                  >
                    <Building className="h-6 w-6 mb-2" />
                    <span className="font-bold text-sm">Company</span>
                  </button>
                </div>
              </div>

              {role === 'student' ? (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <Input name="firstName" label="First Name" required placeholder="" />
                    <Input name="lastName" label="Last Name" required placeholder="" />
                  </div>
                  <Input name="studentId" label="Student ID" placeholder="e.g. 2024001" />
                  <select name="department" className='h-10 w-full border rounded p-2' >
                    <option value="Computer Science">Computer Science</option>
                    <option value="Information Technology">Information Technology</option>
                    <option value="Software Development">Software Development</option>
                    <option value="Business">Business</option>
                    <option value="Engineering">Engineering</option>
                    <option value="Medicine">Medicine</option>
                    <option value="Arts">Arts</option>
                    <option value="Science">Science</option>
                    <option value="Other">Other</option>
                  </select>
                  <select name="yearOfStudy" className='h-10 w-full border rounded p-2' >
                    <option value="">Select Year</option>
                   
                    <option value="2nd Year">Level 3</option>
                    <option value="3rd Year">Level 4</option>
                    <option value="4th Year">Level 5</option>
                  </select>
                   <Input name="schoolName" label="Name of School" placeholder="" />
                </div>
              ) : role === 'school' ? (
                <div className="space-y-4">
                  <div className="">
                    <Input name="schoolName" label="Name of School" required placeholder="enter schoolName" />
                  </div>
                  <Input name="address" label="Address" placeholder="" />
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="">
                    <Input name="companyName" label="Company Name" required placeholder="" />
                  </div>
                  <Input name="address" label="Address" placeholder="" />
                </div>
              )}
              
              {role === 'student' && (
                <div className="grid grid-cols-2 gap-4">
                  <Input name="firstName" label="First Name" required placeholder="" />
                  <Input name="lastName" label="Last Name" required placeholder="" />
                </div>
              )}
              <Input name="phone" label="Phone" type="number" placeholder="+250" />
              <Input name="email" label="Email Address" type="email" required placeholder="name@compuslink.edu" />
              <Input name="password" label="Password" type="password" required placeholder="Create a strong password (min 6 characters)" />

              {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                  {error}
                </div>
              )}

              <Button type="submit" fullWidth size="lg" className="mt-6" disabled={isLoading}>
                {isLoading ? 'Creating Account...' : 'Create Account'}
              </Button>
            </form>

            <div className="mt-8 text-center text-sm text-gray-600">
              Already have an account?{' '}
              <Link to="/login" className="font-medium text-primary-600 hover:text-primary-700 transition-colors">
                Sign in instead
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
