import { useForm, Head, Link } from '@inertiajs/react';
import { useEffect } from 'react';
import AuthLayout from '@/layouts/auth-layout';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';

export default function Login({ status, canResetPassword }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    useEffect(() => {
        return () => {
            reset('password');
        };
    }, []);

    const submit = (e) => {
        e.preventDefault();
        post(route('login'));
    };

    return (
        <AuthLayout
            title="Log in to your account"
            description="Enter your email and password below to log in"
        >
            <Head title="Log in" />

            {status && (
                <div className="mb-4 font-medium text-sm text-green-600">
                    {status}
                </div>
            )}

            <form onSubmit={submit} className="space-y-6">
                <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                        id="email"
                        type="email"
                        name="email"
                        value={data.email}
                        onChange={(e) => setData('email', e.target.value)}
                        required
                        autoFocus
                        autoComplete="username"
                        placeholder="Enter your email"
                    />
                    {errors.email && (
                        <div className="text-sm text-red-600">{errors.email}</div>
                    )}
                </div>

                <div className="space-y-2">
                    <Label htmlFor="password">Password</Label>
                    <Input
                        id="password"
                        type="password"
                        name="password"
                        value={data.password}
                        onChange={(e) => setData('password', e.target.value)}
                        required
                        autoComplete="current-password"
                        placeholder="Enter your password"
                    />
                    {errors.password && (
                        <div className="text-sm text-red-600">{errors.password}</div>
                    )}
                </div>

                <div className="flex items-center space-x-2">
                    <Checkbox
                        id="remember"
                        checked={data.remember}
                        onCheckedChange={(checked) => setData('remember', checked)}
                    />
                    <Label htmlFor="remember" className="text-sm">
                        Remember me
                    </Label>
                </div>

                <div className="flex items-center justify-between">
                    <Button type="submit" disabled={processing} className="w-full">
                        {processing ? 'Logging in...' : 'Log in'}
                    </Button>
                </div>

                <div className="text-center space-y-2">
                    {canResetPassword && (
                        <Link
                            href={route('password.request')}
                            className="text-sm text-gray-600 hover:text-gray-900 underline"
                        >
                            Forgot your password?
                        </Link>
                    )}
                    <div>
                        <span className="text-sm text-gray-600">
                            Don't have an account?{' '}
                        </span>
                        <Link
                            href={route('register')}
                            className="text-sm text-blue-600 hover:text-blue-900 underline"
                        >
                            Register here
                        </Link>
                    </div>
                </div>
            </form>
        </AuthLayout>
    );
}
