const DynamicGreeting = () => {
    let isPremiumUser = true;
    const userName= "John Doe";
    return(
     <div>
        <h1> Welcome Back {userName}! </h1>
        <p>{ isPremiumUser ? "Thank you for being a premium member!" : "Upgrade to premium to enjoy exclusive features!"} </p>
    </div>
    );
}

export default DynamicGreeting;