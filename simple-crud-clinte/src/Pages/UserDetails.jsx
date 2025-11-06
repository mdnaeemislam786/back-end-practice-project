import React from 'react';
import { Link, useLoaderData } from 'react-router';

const UserDetails = () => {
    const user = useLoaderData();
    console.log(user);
    return (
        <div>
            <h1>Details Page</h1>
            <h2>Name: {user.name}</h2>
            <h2>Name: {user.email}</h2>
            <Link to="/">Go Home</Link>
        </div>
    );
};

export default UserDetails;