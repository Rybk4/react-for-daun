export async function GET(request: Request) {
    return Response.json([
        {
            name: 'Makkenzo',
            age: 30,
            city: 'Moscow',
        },
        {
            name: 'NIkita',
            age: 20,
            city: 'Dubai',
        },
    ]);
}
