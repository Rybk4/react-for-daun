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
        <div>
            <ul>
                {ids ? (
                    ids.map((user) => {
                        return (
                            <div key={user.name}>
                                <h2>{user.name}</h2>
                                <p>{user.age}</p>
                                <p>{user.city}</p>
                            </div>
                        );
                    })
                ) : (
                    <p>asd</p>
                )}
            </ul>

            <h1>Счет {count}</h1>
            <h2>Count1 {count1}</h2>
            <button onClick={() => setCount((prev) => prev + 1)}>click</button>
            <span className="hidden text-4xl" ref={zalupa}>
                ZOV
            </span>
        </div>
    );
}
