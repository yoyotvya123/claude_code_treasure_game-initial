import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from './ui/form';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { signIn, signUp } from '../lib/api';
import type { AuthUser } from '../types/auth';

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onAuth: (user: AuthUser) => void;
  defaultTab?: 'signin' | 'signup';
}

interface FormValues {
  username: string;
  password: string;
}

function AuthForm({
  mode,
  onAuth,
  onClose,
}: {
  mode: 'signin' | 'signup';
  onAuth: (user: AuthUser) => void;
  onClose: () => void;
}) {
  const [serverError, setServerError] = useState('');
  const form = useForm<FormValues>({ defaultValues: { username: '', password: '' } });

  const onSubmit = async (values: FormValues) => {
    setServerError('');
    try {
      const user = mode === 'signin'
        ? await signIn(values.username, values.password)
        : await signUp(values.username, values.password);
      onAuth(user);
      onClose();
    } catch (err) {
      setServerError(err instanceof Error ? err.message : 'Something went wrong');
    }
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="username"
          rules={{
            required: 'Username is required',
            ...(mode === 'signup' && {
              pattern: {
                value: /^[a-zA-Z0-9_]{3,30}$/,
                message: 'Username must be 3–30 alphanumeric characters or underscores',
              },
            }),
          }}
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-amber-900">Username</FormLabel>
              <FormControl>
                <Input placeholder="treasure_hunter" {...field} className="border-amber-300 focus-visible:ring-amber-400" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="password"
          rules={{
            required: 'Password is required',
            ...(mode === 'signup' && {
              minLength: { value: 6, message: 'Password must be at least 6 characters' },
            }),
          }}
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-amber-900">Password</FormLabel>
              <FormControl>
                <Input type="password" placeholder="••••••" {...field} className="border-amber-300 focus-visible:ring-amber-400" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {serverError && (
          <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-md px-3 py-2">
            {serverError}
          </p>
        )}

        <Button
          type="submit"
          disabled={form.formState.isSubmitting}
          className="w-full bg-amber-600 hover:bg-amber-700 text-white"
        >
          {form.formState.isSubmitting
            ? mode === 'signin' ? 'Signing in…' : 'Creating account…'
            : mode === 'signin' ? 'Sign In' : 'Create Account'}
        </Button>
      </form>
    </Form>
  );
}

export default function AuthDialog({ open, onOpenChange, onAuth, defaultTab = 'signin' }: Props) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md bg-amber-50 border-amber-300">
        <DialogHeader>
          <DialogTitle className="text-center text-xl text-amber-900">
            Welcome, Treasure Hunter!
          </DialogTitle>
        </DialogHeader>

        <Tabs defaultValue={defaultTab}>
          <TabsList className="grid w-full grid-cols-2 bg-amber-100">
            <TabsTrigger value="signin" className="data-[state=active]:bg-amber-600 data-[state=active]:text-white">
              Sign In
            </TabsTrigger>
            <TabsTrigger value="signup" className="data-[state=active]:bg-amber-600 data-[state=active]:text-white">
              Sign Up
            </TabsTrigger>
          </TabsList>

          <TabsContent value="signin" className="mt-4">
            <AuthForm mode="signin" onAuth={onAuth} onClose={() => onOpenChange(false)} />
          </TabsContent>

          <TabsContent value="signup" className="mt-4">
            <AuthForm mode="signup" onAuth={onAuth} onClose={() => onOpenChange(false)} />
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}
