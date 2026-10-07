import RouteTransition from '@/components/RouteTransition';

export default function SolutionsLayout({ children }: { children: React.ReactNode }) {
    return <RouteTransition>{children}</RouteTransition>;
}
