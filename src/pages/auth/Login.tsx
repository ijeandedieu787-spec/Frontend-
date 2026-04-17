import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Card, CardContent } from '../../components/ui/Card';
import { GraduationCap, Building, User, School } from 'lucide-react';
import { authService } from '../../services/authService';

export default function Login() {
  const navigate = useNavigate();
  const [role, setRole] = useState<'student' | 'admin' | 'company' | 'school'>('student');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const result = await authService.login({ email, password });
      
      // Navigate to appropriate dashboard based on role
      const dashboardRoutes = {
        student: '/student/dashboard',
        admin: '/admin/dashboard',
        company: '/company/dashboard',
        school: '/school/dashboard'
      };
      
      navigate(dashboardRoutes[result.user.role]);
    } catch (error: any) {
      setError(error.error || 'Login failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-blue-200">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="h-16 w-16 bg-blue-400 rounded-2xl flex items-center justify-center shadow-lg">
              <GraduationCap className="h-8 w-8 text-primary-600" />
            </div>
          </div>
          <h2 className="text-3xl font-bold text-gray-900 tracking-tight">Welcome to CompusLink</h2>
          <p className="text-gray-600 mt-2">Sign in to your campus account</p>
        </div>

        <Card>
          <CardContent className="p-8">
            <form onSubmit={handleLogin} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Select Your Role</label>
                <div className="grid grid-cols-3 gap-3">
                  <button
                    type="button"
                    onClick={() => setRole('student')}
                    className={`p-3 border rounded-lg flex flex-col items-center gap-2 transition-all ${
                      role === 'student' 
                        ? 'border-primary-500 bg-primary-50 text-primary-700' 
                        : 'border-gray-300 hover:border-gray-400'
                    }`}
                  >
                    <User className="h-5 w-5" />
                    <span className="text-sm font-medium">Student</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setRole('school')}
                    className={`p-3 border rounded-lg flex flex-col items-center gap-2 transition-all ${
                      role === 'school' 
                        ? 'border-primary-500 bg-primary-50 text-primary-700' 
                        : 'border-gray-300 hover:border-gray-400'
                    }`}
                  >
                    <School className="h-5 w-5" />
                    <span className="text-sm font-medium">School</span>
                  </button>
              
                  <button
                    type="button"
                    onClick={() => setRole('company')}
                    className={`p-3 border rounded-lg flex flex-col items-center gap-2 transition-all ${
                      role === 'company' 
                        ? 'border-primary-500 bg-primary-50 text-primary-700' 
                        : 'border-gray-300 hover:border-gray-400'
                    }`}
                  >
                    <Building className="h-5 w-5" />
                    <span className="text-sm font-medium">Company</span>
                  </button>
                 
                </div>
              </div>

              <Input
                label="Email Address"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={`name@${role === 'company' ? 'company.com' : role === 'school' ? 'school.edu' : 'compuslink.edu'}`}
              />
              
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-sm font-medium text-gray-700">Password</label>
                  <a href="#" className="font-medium text-sm text-primary-600 hover:text-primary-700 transition-colors">
                    Forgot password?
                  </a>
                </div>
                <Input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                />
              </div>

              {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                  {error}
                </div>
              )}

              <Button type="submit" fullWidth size="lg" className="mt-6" disabled={isLoading}>
                {isLoading ? 'Signing in...' : 'Sign In'}
              </Button>
            </form>

            <div className="mt-8 text-center text-sm text-gray-600">
              Don't have an account?{' '}
              <Link to="/register" className="font-medium text-primary-600 hover:text-primary-700 transition-colors">
                Sign up for CompusLink
              </Link>
            </div>
          </CardContent>
        </Card>

        <div className="mt-8 text-center">
          <p className="text-xs text-gray-500">
            Test accounts: admin@compuslink.edu | student@compuslink.edu | faculty@compuslink.edu | company@company.com | school@school.edu
          </p>
          <p className="text-xs text-gray-400 mt-1">Password: password</p>
        </div>
      </div>
    </div>
  );
}
