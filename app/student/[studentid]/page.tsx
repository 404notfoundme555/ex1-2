export default async function Student({ params }: { params: { studentid: string } }) {
    const { studentid } = await params;
    return (
        <>
            <h1>Student ID</h1>
            <p>Student ID page {studentid}</p>
        </>
    );
}   