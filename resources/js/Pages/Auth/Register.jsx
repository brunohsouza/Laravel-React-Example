import { useForm, Head, Link } from '@inertiajs/react';
import { useEffect } from 'react';
import AuthLayout from '@/layouts/auth-layout';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';

export default function Register() {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
    });

    useEffect(() => {
        return () => {
            reset('password', 'password_confirmation');
        };
    }, []);

    const submit = (e) => {
        e.preventDefault();
        post(route('register'));
    };

    return (
        <AuthLayout
            title="Create an account"
            description="Enter your details below to create your account"
        >
            <Head title="Register" />

            <form onSubmit={submit} className="space-y-6">
                <div className="space-y-2">
                    <Label htmlFor="name">Name</Label>
                    <Input
                        id="name"
                        type="text"
                        name="name"
                        value={data.name}
                        onChange={(e) => setData('name', e.target.value)}
                        required
                        autoFocus
                        autoComplete="name"
                        placeholder="Enter your full name"
                    />
                    {errors.name && (
                        <div className="text-sm text-red-600">{errors.name}</div>
                    )}
                </div>

                <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                        id="email"
                        type="email"
                        name="email"
                        value={data.email}
                        onChange={(e) => setData('email', e.target.value)}
                        required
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
                        autoComplete="new-password"
                        placeholder="Enter your password"
                    />
                    {errors.password && (
                        <div className="text-sm text-red-600">{errors.password}</div>
                    )}
                </div>

                <div className="space-y-2">
                    <Label htmlFor="password_confirmation">Confirm Password</Label>
                    <Input
                        id="password_confirmation"
                        type="password"
                        name="password_confirmation"
                        value={data.password_confirmation}
                        onChange={(e) => setData('password_confirmation', e.target.value)}
                        required
                        autoComplete="new-password"
                        placeholder="Confirm your password"
                    />
                    {errors.password_confirmation && (
                        <div className="text-sm text-red-600">{errors.password_confirmation}</div>
                    )}
                </div>

                <div className="flex items-center justify-between">
                    <Button type="submit" disabled={processing} className="w-full">
                        {processing ? 'Creating account...' : 'Register'}
                    </Button>
                </div>

                <div className="text-center">
                    <span className="text-sm text-gray-600">
                        Already have an account?{' '}
                    </span>
                    <Link
                        href={route('login')}
                        className="text-sm text-blue-600 hover:text-blue-900 underline"
                    >
                        Log in here
                    </Link>
                </div>
            </form>
        </AuthLayout>
    );
}
