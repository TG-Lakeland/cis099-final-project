const enter = document.getElementById("Enter");
const Character = document.getElementById("name");
const button = document.getElementById("submit-btn");
const Tale = document.getElementById("story"); 
const stories = [
(name) => `${name} is a beggar whose parents died when they were young. They spent their whole life learning how to steal to survive until one day they stole from the richest man in their town. Now they are on the run from the law and hired goons from the criminal underworld.`,
(name) => `${name} is a knight framed for a crime they didn't commit. Leaving behind their loved ones, ${name} vowed to clear their name and find the true culprit of these horrible crimes.`,
(name) => `${name} was born with extreme powers and taken into a guild of mages, but the guild only wants to harness their power for their own gain. ${name} escaped and keeps their powers hidden so it doesn't fall into the wrong hands again.`,
(name) => `${name} started off as a farmer until joining a peaceful tribe of monks. After learning their ways ${name} swears to fight against all evil and become a legendary hero.`,
(name) => `${name} witnessed the death of their family. Full of rage ${name} vows vengence on the people who murdered their family no matter the cost.`,
(name) => `${name} a warrior with an unbreakable spirit, wanders the lands saving those who are unable to help themselves.`,
];
button.addEventListener("click", () => {
const userName = Character.value.trim();

if (userName === "")
    Tale.textContent = "Every story has a name. Please enter a name.";
else {
const randomIndex = Math.floor(Math.random() * stories.length);
const selectedStory = stories[randomIndex](userName);

    Tale.textContent = selectedStory;


}})