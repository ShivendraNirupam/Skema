

interface PageProps {
    params: Promise<{
        credentialId: string;
    }>
}

export default async function Credential({ params }: PageProps) {
    return (
        <div>
            Credential Id: {(await params).credentialId}
        </div>
    )
}