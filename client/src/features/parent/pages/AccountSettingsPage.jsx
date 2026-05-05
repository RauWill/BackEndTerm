import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useAuth } from '../../../context/AuthContext';
import { updateProfile } from '../../../services/auth.api';
import Spinner from '../../../components/ui/Spinner';

const profileSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  audioEnabled: z.boolean(),
});

const passwordSchema = z.object({
  currentPassword: z.string().min(1, 'Current password is required'),
  password: z.string().min(8, 'At least 8 characters')
    .regex(/[A-Z]/, 'Needs uppercase')
    .regex(/[a-z]/, 'Needs lowercase')
    .regex(/[0-9]/, 'Needs a number'),
  confirmPassword: z.string(),
}).refine((d) => d.password === d.confirmPassword, {
  message: "Passwords don't match",
  path: ['confirmPassword'],
});

export default function AccountSettingsPage() {
  const { user, updateUser } = useAuth();
  const [profileMsg, setProfileMsg] = useState('');
  const [passwordMsg, setPasswordMsg] = useState('');

  const profileForm = useForm({
    resolver: zodResolver(profileSchema),
    defaultValues: { name: user?.name || '', audioEnabled: user?.audioEnabled ?? true },
  });

  const passwordForm = useForm({ resolver: zodResolver(passwordSchema) });

  const onProfileSubmit = async (data) => {
    setProfileMsg('');
    try {
      const res = await updateProfile(user.id, data);
      updateUser({ name: res.data.data.name, audioEnabled: res.data.data.audioEnabled });
      setProfileMsg('Profile updated successfully!');
    } catch (err) {
      setProfileMsg(err?.response?.data?.message || 'Update failed');
    }
  };

  const onPasswordSubmit = async (data) => {
    setPasswordMsg('');
    try {
      await updateProfile(user.id, { currentPassword: data.currentPassword, password: data.password });
      setPasswordMsg('Password changed successfully!');
      passwordForm.reset();
    } catch (err) {
      setPasswordMsg(err?.response?.data?.message || 'Password change failed');
    }
  };

  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-bold text-gray-900 mb-8">Account Settings</h1>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Profile</h2>
        <form onSubmit={profileForm.handleSubmit(onProfileSubmit)} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Name</label>
            <input
              {...profileForm.register('name')}
              className={`input-parent ${profileForm.formState.errors.name ? 'border-red-400' : ''}`}
            />
            {profileForm.formState.errors.name && (
              <p className="text-red-500 text-xs mt-1">{profileForm.formState.errors.name.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Email</label>
            <input value={user?.email} disabled className="input-parent bg-gray-50 text-gray-500 cursor-not-allowed" />
          </div>

          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
            <div>
              <p className="font-semibold text-gray-900 text-sm">Audio sounds in child interface</p>
              <p className="text-xs text-gray-500 mt-0.5">Toggle sound effects and feedback audio for children</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" {...profileForm.register('audioEnabled')} className="sr-only peer" />
              <div className="w-11 h-6 bg-gray-200 peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600" />
            </label>
          </div>

          {profileMsg && (
            <p className={`text-sm font-medium ${profileMsg.includes('success') ? 'text-green-600' : 'text-red-600'}`}>
              {profileMsg}
            </p>
          )}

          <button type="submit" disabled={profileForm.formState.isSubmitting} className="btn-parent-primary flex items-center gap-2">
            {profileForm.formState.isSubmitting ? <Spinner size="sm" color="white" /> : 'Save changes'}
          </button>
        </form>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Change Password</h2>
        <form onSubmit={passwordForm.handleSubmit(onPasswordSubmit)} className="space-y-4">
          {['currentPassword', 'password', 'confirmPassword'].map((field) => (
            <div key={field}>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                {field === 'currentPassword' ? 'Current password' : field === 'password' ? 'New password' : 'Confirm new password'}
              </label>
              <input
                {...passwordForm.register(field)}
                type="password"
                className={`input-parent ${passwordForm.formState.errors[field] ? 'border-red-400' : ''}`}
              />
              {passwordForm.formState.errors[field] && (
                <p className="text-red-500 text-xs mt-1">{passwordForm.formState.errors[field].message}</p>
              )}
            </div>
          ))}

          {passwordMsg && (
            <p className={`text-sm font-medium ${passwordMsg.includes('success') ? 'text-green-600' : 'text-red-600'}`}>
              {passwordMsg}
            </p>
          )}

          <button type="submit" disabled={passwordForm.formState.isSubmitting} className="btn-parent-primary flex items-center gap-2">
            {passwordForm.formState.isSubmitting ? <Spinner size="sm" color="white" /> : 'Update password'}
          </button>
        </form>
      </div>
    </div>
  );
}
