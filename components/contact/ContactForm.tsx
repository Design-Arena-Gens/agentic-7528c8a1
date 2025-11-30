'use client';

import {useForm} from 'react-hook-form';
import {z} from 'zod';
import {zodResolver} from '@hookform/resolvers/zod';
import {useTranslations} from 'next-intl';
import {useState} from 'react';

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  message: z.string().min(10)
});

type FormValues = z.infer<typeof schema>;

export function ContactForm() {
  const t = useTranslations('contact');
  const {register, handleSubmit, formState, reset} = useForm<FormValues>({
    resolver: zodResolver(schema)
  });
  const [ok, setOk] = useState(false);

  const onSubmit = async (values: FormValues) => {
    setOk(false);
    await fetch('/api/contact', {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify(values)
    });
    setOk(true);
    reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <label className="block text-sm font-medium">{t('name')}</label>
        <input className="mt-1 w-full rounded-md border px-3 py-2" {...register('name')} />
      </div>
      <div>
        <label className="block text-sm font-medium">{t('email')}</label>
        <input className="mt-1 w-full rounded-md border px-3 py-2" {...register('email')} />
      </div>
      <div>
        <label className="block text-sm font-medium">{t('message')}</label>
        <textarea className="mt-1 w-full rounded-md border px-3 py-2" rows={5} {...register('message')} />
      </div>
      <button
        type="submit"
        className="rounded-md bg-primary text-white px-4 py-2 hover:bg-primary-dark disabled:opacity-50"
        disabled={formState.isSubmitting}
      >
        {t('send')}
      </button>
      {ok && <p className="text-green-600 text-sm">{t('success')}</p>}
    </form>
  );
}
