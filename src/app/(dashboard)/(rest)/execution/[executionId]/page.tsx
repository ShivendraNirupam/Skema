

interface PageProps {
    params: Promise<{
        executionId: string;
    }>
}

export default async function Execution({ params }: PageProps) {
    return (
        <div>
            Execution Id: { (await params).executionId}
        </div>
    )
}