import React from 'react'

const DynamicGreeting = () => {
    let isPremiumUser = true;
    const userName= "John Doe";
    <h1> Welcome Back {userName}! </h1>,
    <p>{ isPremiumUser ? "Thank you for being a premium member!" : "Upgrade to premium to enjoy exclusive features!"} </p>

}

export default DynamicGreeting;