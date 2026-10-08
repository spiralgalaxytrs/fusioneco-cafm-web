import RouteTransition from '@/components/RouteTransition';

export default function IndustriesLayout({ children }: { children: React.ReactNode }) {
    return <RouteTransition>{children}</RouteTransition>;
}
