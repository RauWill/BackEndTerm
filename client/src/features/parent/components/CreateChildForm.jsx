import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { createChild } from '../../../services/children.api';
import { AVATARS } from '../../../utils/formatters';
import Spinner from '../../../components/ui/Spinner';
import { useState } from 'react';

const schema = z.object({
  name: z.string().min(1, 'Name is required').max(50),
  age: z.coerce.number().int().min(3, 'Age must be at least 3').max(8, 'Age must be at most 8'),
  avatar: z.string(),
});

const AVATAR_KEYS = Object.keys(AVATARS);

export default function CreateChildForm({ onSuccess, onCancel }) {
  const [serverError, setServerError] = useState('');
  const { register, handleSubmit, watch, setValue, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(schema),
    defaultValues: { avatar: 'owl' },
  });

  const selectedAvatar = watch('avatar');

  const onSubmit = async (data) => {
    setServerError('');
    try {
      const res = await createChild(data);
      onSuccess(res.data.data);
    } catch (err) {
      setServerError(err?.response?.data?.message || 'Failed to create profile');
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      {serverError && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-3 text-sm text-red-700">{serverError}</div>
      )}

      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1.5">Child's name</label>
        <input {...register('name')} type="text" placeholder="e.g. Emma" className={`input-parent ${errors.name ? 'border-red-400' : ''}`} />
        {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
      </div>

      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1.5">Age</label>
        <select {...register('age')} className={`input-parent ${errors.age ? 'border-red-400' : ''}`}>
          {[3, 4, 5, 6, 7, 8].map((a) => (
            <option key={a} value={a}>{a} years old</option>
          ))}
        </select>
        {errors.age && <p className="text-red-500 text-xs mt-1">{errors.age.message}</p>}
      </div>

      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">Choose an avatar</label>
        <div className="grid grid-cols-4 gap-2">
          {AVATAR_KEYS.map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setValue('avatar', key)}
              className={`p-3 rounded-2xl text-3xl transition-all border-4 ${
                selectedAvatar === key
                  ? 'border-blue-500 bg-blue-50 scale-110'
                  : 'border-transparent bg-gray-100 hover:bg-gray-200'
              }`}
              aria-label={key}
              title={key}
            >
              {AVATARS[key]}
            </button>
          ))}
        </div>
      </div>

      <div className="flex gap-3 pt-2">
        <button type="button" onClick={onCancel} className="flex-1 btn-parent-secondary">
          Cancel
        </button>
        <button type="submit" disabled={isSubmitting} className="flex-1 btn-parent-primary flex items-center justify-center gap-2">
          {isSubmitting ? <Spinner size="sm" color="white" /> : 'Create Profile'}
        </button>
      </div>
    </form>
  );
}
