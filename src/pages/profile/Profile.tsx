import { useEffect, useRef, useState } from 'react';
import { Card, CardContent } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Modal } from '../../components/ui/Modal';
import { CircleUser, Mail, MapPin, BadgeCheck, UploadCloud, Eye, EyeOff, Download, Share2, Award, BookOpen } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { userService } from '../../services';
import type { UpdateProfileData } from '../../services';

export default function Profile() {
  const location = useLocation();
  const { user, updateUser } = useAuth();
  const role = user?.role || location.pathname.split('/')[1] || 'student';

  const [displayName, setDisplayName] = useState(user?.firstName && user?.lastName ? `${user.firstName} ${user.lastName}` : user?.username || '');
  const [publicEmail, setPublicEmail] = useState(user?.email || '');
  const [bio, setBio] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [saveNotice, setSaveNotice] = useState<string | null>(null);
  const [showAvatarPreview, setShowAvatarPreview] = useState(false);
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);
  const [showSkills, setShowSkills] = useState(false);
  const [showAchievements, setShowAchievements] = useState(false);
  const [skills, setSkills] = useState<string[]>([]);
  const [achievements, setAchievements] = useState<string[]>([]);
  const avatarFileInputRef = useRef<HTMLInputElement>(null);

  // Load user profile data
  useEffect(() => {
    const loadProfile = async () => {
      if (user) {
        setDisplayName(user.firstName && user.lastName ? `${user.firstName} ${user.lastName}` : user.username);
        setPublicEmail(user.email);
        
        try {
          const response = await userService.getCurrentUserProfile();
          if (response.success && response.data) {
            const profile = response.data;
            setBio(profile.profile?.bio || '');
            setSkills(profile.profile?.skills || []);
            setAchievements(profile.profile?.experience ? [profile.profile.experience] : []);
            setAvatarUrl(profile.profile?.avatar || null);
          }
        } catch (err: any) {
          console.error('Failed to load profile:', err);
          setError(err.error || 'Failed to load profile');
        }
      }
    };

    loadProfile();
  }, [user]);

  useEffect(() => {
    return () => {
      if (avatarUrl && avatarUrl.startsWith('blob:')) {
        URL.revokeObjectURL(avatarUrl);
      }
    };
  }, [avatarUrl]);

  const handleAvatarFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file || !file.type.startsWith('image/')) return;
    
    // Create preview
    const previewUrl = URL.createObjectURL(file);
    setAvatarUrl(previewUrl);
    setShowAvatarPreview(true);

    // Upload avatar
    try {
      setLoading(true);
      const response = await userService.updateAvatar(file);
      if (response.success && response.data) {
        setAvatarUrl(response.data.avatar);
        setSaveNotice('Avatar updated successfully!');
      }
    } catch (err: any) {
      setError(err.error || 'Failed to update avatar');
      // Revert to previous avatar on error
      if (user) {
        const profileResponse = await userService.getCurrentUserProfile();
        if (profileResponse.success && profileResponse.data) {
          setAvatarUrl(profileResponse.data.profile?.avatar || null);
        }
      }
    } finally {
      setLoading(false);
    }
  };

  const openAvatarPicker = () => avatarFileInputRef.current?.click();

  const removeAvatar = () => {
    setAvatarUrl((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return null;
    });
  };

  const handleSave = async () => {
    if (!user) return;
    
    setLoading(true);
    setError(null);
    
    try {
      const profileData: UpdateProfileData = {
        firstName: displayName.split(' ')[0] || displayName,
        lastName: displayName.split(' ').slice(1).join(' ') || '',
        email: publicEmail,
        bio,
        skills,
        experience: achievements.join(', ')
      };

      const response = await userService.updateProfile(profileData);
      if (response.success && response.data) {
        updateUser(response.data);
        setSaveNotice('Profile updated successfully!');
        setTimeout(() => setSaveNotice(null), 4000);
      }
    } catch (err: any) {
      setError(err.error || 'Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  const handleAddSkill = () => {
    const newSkill = prompt('Enter a new skill:');
    if (newSkill && !skills.includes(newSkill)) {
      setSkills([...skills, newSkill]);
    }
  };

  const handleRemoveSkill = (skillToRemove: string) => {
    setSkills(skills.filter(skill => skill !== skillToRemove));
  };

  const handleAddAchievement = () => {
    const newAchievement = prompt('Enter a new achievement:');
    if (newAchievement && !achievements.includes(newAchievement)) {
      setAchievements([...achievements, newAchievement]);
    }
  };

  const handleRemoveAchievement = (achievementToRemove: string) => {
    setAchievements(achievements.filter(achievement => achievement !== achievementToRemove));
  };

  const handleShareProfile = () => {
    const profileUrl = window.location.href;
    navigator.clipboard.writeText(profileUrl);
    alert('Profile link copied to clipboard!');
  };

  const handleDownloadProfile = () => {
    const profileData = {
      name: displayName,
      email: publicEmail,
      bio: bio,
      skills: skills,
      achievements: achievements
    };
    const dataStr = JSON.stringify(profileData, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    const exportFileDefaultName = 'profile-data.json';
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold text-primary-700 capitalize">{role} Profile</h1>
        <p className="text-slate-600 mt-1">Manage your public profile visibility and information details.</p>
      </div>

      {error && (
                <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-900">
                  {error}
                </div>
              )}

              {saveNotice && (
                <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900">
                  {saveNotice}
                </div>
              )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Profile Card Left */}
        <div className="md:col-span-1 space-y-4">
          <Card>
            <CardContent className="p-6 flex flex-col items-center text-center">
              <input
                ref={avatarFileInputRef}
                type="file"
                accept="image/*"
                className="sr-only"
                aria-hidden
                tabIndex={-1}
                onChange={handleAvatarFile}
              />
              <button
                type="button"
                className="group relative w-24 h-24 rounded-full bg-slate-100 flex items-center justify-center mb-2 border-4 border-white shadow-sm cursor-pointer transition-colors hover:bg-primary-50 hover:border-primary-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 overflow-hidden"
                title="View or change profile picture"
                aria-label="View or change profile picture"
                onClick={() => setShowAvatarPreview(true)}
              >
                {avatarUrl ? (
                  <img
                    src={avatarUrl}
                    alt=""
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <CircleUser
                    className="h-16 w-16 text-slate-400 transition-colors group-hover:text-primary-600"
                    aria-hidden
                  />
                )}
              </button>
              <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 mb-2 text-xs">
                <button
                  type="button"
                  className="text-primary-700 hover:text-primary-800 hover:underline"
                  onClick={openAvatarPicker}
                >
                  Upload photo
                </button>
                <span className="text-slate-300" aria-hidden>
                  ·
                </span>
                <Link to={`/${role}/settings`} className="text-slate-600 hover:text-slate-900 hover:underline">
                  Account settings
                </Link>
              </div>
              <h2 className="text-lg font-bold text-slate-900 cursor-pointer hover:text-primary-700 transition-colors" onClick={() => alert('Profile name editing coming soon!')}>{displayName}</h2>
              <p className="text-sm font-medium text-primary-600 capitalize mb-4">{role} Account</p>
              
              <div className="w-full space-y-3 text-sm text-slate-600 text-left">
                <div className="flex items-center gap-2 border-t border-slate-100 pt-3 min-w-0">
                  <Mail className="h-4 w-4 text-slate-400 shrink-0" aria-hidden />
                  <a
                    href={`mailto:${publicEmail}`}
                    className="truncate text-left text-primary-700 hover:text-primary-800 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 rounded-sm"
                    title={`Email ${publicEmail}`}
                  >
                    {publicEmail}
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-slate-400" />
                  <button 
                    className="text-slate-600 hover:text-primary-700 hover:underline transition-colors"
                    onClick={() => alert('Location settings coming soon!')}
                  >
                    Kigali, Rwanda
                  </button>
                </div>
                {role === 'student' && (
                  <div className="flex items-center gap-2">
                    <BadgeCheck className="h-4 w-4 text-emerald-500" />
                    <button 
                      className="text-emerald-700 font-medium hover:text-emerald-800 hover:underline transition-colors"
                      onClick={() => alert('Verification details coming soon!')}
                    >
                      Verified Student
                    </button>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <Card>
            <CardContent className="p-4 space-y-2">
              <Button 
                variant="outline" 
                className="w-full justify-center gap-2"
                onClick={handleShareProfile}
              >
                <Share2 className="h-4 w-4" />
                Share Profile
              </Button>
              <Button 
                variant="outline" 
                className="w-full justify-center gap-2"
                onClick={handleDownloadProfile}
              >
                <Download className="h-4 w-4" />
                Download Data
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Edit Form Right */}
        <div className="md:col-span-2 space-y-6">
          <Card>
            <CardContent className="p-6 space-y-4">
              <h3 className="font-bold text-lg text-slate-900 border-b border-slate-100 pb-2">Basic Information</h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  label="Display Name"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                />
                <Input
                  label="Public Email"
                  type="email"
                  value={publicEmail}
                  onChange={(e) => setPublicEmail(e.target.value)}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Bio / Description</label>
                <textarea 
                  className="w-full h-24 rounded-lg border border-slate-300 p-3 text-sm focus:ring-primary-500 focus:border-primary-500"
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                />
              </div>

              {role === 'student' && (
                <div className="pt-4 border-t border-slate-100">
                  <h3 className="font-bold text-sm text-slate-900 mb-3">Resume Upload</h3>
                  <div 
                    className="border-2 border-dashed border-slate-200 rounded-lg p-6 text-center hover:bg-slate-50 hover:border-primary-300 transition-all cursor-pointer group"
                    onClick={() => document.getElementById('resume-upload')?.click()}
                  >
                    <input
                      id="resume-upload"
                      type="file"
                      accept=".pdf,.doc,.docx"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          alert(`Resume "${file.name}" uploaded successfully!`);
                        }
                      }}
                    />
                    <UploadCloud className="h-8 w-8 text-slate-400 mx-auto mb-2 group-hover:text-primary-600 transition-colors" />
                    <p className="text-sm font-medium text-primary-600 group-hover:text-primary-700">Click to upload a new resume</p>
                    <p className="text-xs text-slate-500 mt-1">PDF or Word doc up to 5MB</p>
                  </div>
                </div>
              )}

              {/* Skills Section */}
              <div className="pt-4 border-t border-slate-100">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-bold text-sm text-slate-900 flex items-center gap-2">
                    <Award className="h-4 w-4 text-primary-600" />
                    Skills & Expertise
                  </h3>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => setShowSkills(!showSkills)}
                    className="flex items-center gap-1"
                  >
                    {showSkills ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
                    {showSkills ? 'Hide' : 'Show'}
                  </Button>
                </div>
                {showSkills && (
                  <div className="space-y-2">
                    <div className="flex flex-wrap gap-2">
                      {skills.map((skill, index) => (
                        <span 
                          key={index}
                          className="inline-flex items-center gap-1 px-3 py-1 bg-primary-100 text-primary-700 text-sm rounded-full hover:bg-primary-200 transition-colors cursor-pointer group"
                          onClick={() => handleRemoveSkill(skill)}
                        >
                          {skill}
                          <button className="opacity-0 group-hover:opacity-100 transition-opacity">
                            ×
                          </button>
                        </span>
                      ))}
                      <button
                        onClick={handleAddSkill}
                        className="px-3 py-1 border border-dashed border-primary-300 text-primary-600 text-sm rounded-full hover:bg-primary-50 transition-colors"
                      >
                        + Add Skill
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Achievements Section */}
              <div className="pt-4 border-t border-slate-100">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-bold text-sm text-slate-900 flex items-center gap-2">
                    <BookOpen className="h-4 w-4 text-amber-600" />
                    Achievements
                  </h3>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => setShowAchievements(!showAchievements)}
                    className="flex items-center gap-1"
                  >
                    {showAchievements ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
                    {showAchievements ? 'Hide' : 'Show'}
                  </Button>
                </div>
                {showAchievements && (
                  <div className="space-y-2">
                    {achievements.map((achievement, index) => (
                      <div 
                        key={index}
                        className="flex items-center justify-between p-3 bg-amber-50 border border-amber-200 rounded-lg hover:bg-amber-100 transition-colors group"
                      >
                        <span className="text-sm text-amber-800">{achievement}</span>
                        <button
                          onClick={() => handleRemoveAchievement(achievement)}
                          className="opacity-0 group-hover:opacity-100 text-amber-600 hover:text-amber-800 transition-opacity"
                        >
                          ×
                        </button>
                      </div>
                    ))}
                    <button
                      onClick={handleAddAchievement}
                      className="w-full p-3 border border-dashed border-amber-300 text-amber-600 text-sm rounded-lg hover:bg-amber-50 transition-colors"
                    >
                      + Add Achievement
                    </button>
                  </div>
                )}
              </div>

              <div className="pt-4 flex justify-end">
                <Button 
                  onClick={handleSave} 
                  disabled={loading}
                  className="min-w-[120px]"
                >
                  {loading ? 'Saving...' : 'Save Profile Details'}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

      </div>

      <Modal
        isOpen={showAvatarPreview}
        onClose={() => setShowAvatarPreview(false)}
        title="Profile picture"
        footer={
          <div className="flex flex-wrap items-center justify-end gap-2 w-full">
            {avatarUrl ? (
              <Button variant="outline" className="text-red-700 border-red-200 hover:bg-red-50" onClick={removeAvatar}>
                Remove photo
              </Button>
            ) : null}
            <Button variant="outline" onClick={openAvatarPicker}>
              {avatarUrl ? 'Replace photo' : 'Upload photo'}
            </Button>
            <Button onClick={() => setShowAvatarPreview(false)}>Close</Button>
          </div>
        }
      >
        <div className="flex flex-col items-center gap-4 py-2">
          <div className="w-64 h-64 sm:w-72 sm:h-72 rounded-full bg-slate-100 border-4 border-white shadow-md flex items-center justify-center overflow-hidden">
            {avatarUrl ? (
              <img src={avatarUrl} alt="Profile preview" className="h-full w-full object-cover" />
            ) : (
              <CircleUser className="h-44 w-44 sm:h-48 sm:w-48 text-slate-400" aria-hidden />
            )}
          </div>
          <p className="text-xs text-slate-500 text-center max-w-sm">
            Photos are stored in this browser session only (demo). Connect storage to save your picture permanently.
          </p>
        </div>
      </Modal>
    </div>
  );
}
