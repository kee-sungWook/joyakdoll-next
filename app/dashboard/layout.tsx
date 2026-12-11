export default function DashboardLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="flex h-full gap-10">
            <aside>대시보드 사이드바</aside>
            <section>{children}</section>
        </div>
    );
}
