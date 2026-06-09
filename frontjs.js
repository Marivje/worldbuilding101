function changeLocation(place){

    const title = document.getElementById("locationTitle");
    const text = document.getElementById("locationText");
    const link = document.getElementById("locationLink");

    if(place === "nosi"){
        title.textContent = "Nosi Bay";
        text.textContent = "If a user cannot understand what the product is about, " +
            "it creates a detachment from the immersiveness, " +
            "and thereby the world they find themselves in becomes untrustworthy." +
            "This can also happen in, for example, marketing, " +
            "where the universe they work in remains trustworthy, " +
            "so that distrust is not aroused in the product's properties and story.";
    }

    if(place === "capital"){
        title.textContent = "The Capital";
        text.textContent = "Environmental storytelling and visual communication. " +
            "Small things help create a story, so it is important in worldbuilding to pay " +
            "attention to what each part tells. " +
            "Here, user journeys can be a good idea to test. " +
            "Navigation is important because it makes the experience of using a product clear and easy to follow. " +
            "If it is difficult to find your way around, it can create confusion and frustration."
    }

    if(place === "barend"){
        title.textContent = "The Barend Land";
        text.textContent = "Think about the purpose behind your design decisions." +
            "Why choose that particular color or placement? " +
            "These choices are part of the story being told and play an important role, " +
            "as they can significantly influence the user journey, user flow, " +
            "and visual communication. Pay attention to layout and accessibility to ensure a clear, " +
            "intuitive, and engaging experience for the user.";
    }
}