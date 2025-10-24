'use client';
import { useEffect, useRef, useState } from 'react';

interface IUser {
    name: string;
    age: number;
    city: string;
}

export default function Home() {
    const zalupa = useRef<HTMLSpanElement>(null);
    const [count, setCount] = useState(0);
    const [count1, setCount1] = useState(count);

    const [ids, setIds] = useState<IUser[] | null>(null);

    const incrementCount1 = () => {
        setCount1((prev) => prev + 2);
    };

    useEffect(() => {
        setTimeout(() => {
            incrementCount1();
        }, 0);

        if (count > 10 && zalupa.current) {
            zalupa.current.className = 'visible';
        }

        const govno = async () => {
            const responseIds = await fetch('/api/profile').then((response) => response.json());

            setIds(responseIds);
        };

        govno();
    }, [count]);

    return (
        <div className="flex justify-center items-center h-screen w-full">
            <h1 className="text-4xl italic">dashboard</h1>
        </div>
    );
}
