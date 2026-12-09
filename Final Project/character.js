const next = document.getElementById("next-btn");
const text = document.getElementById("bio");
const name = document.getElementById("title");
const pic = document.getElementById("Picture");
let clickCount = 0;

next.addEventListener("click", () => {
    clickCount++;

    if (clickCount === 1) {
    pic.src = "Images/Druid.jpg";
    name.textContent="Druid";
    text.textContent="Druid's have a deep connection to nature and can transform into any animal."
    }
    else if (clickCount === 2) {
    pic.src = "Images/Bard.jpg";
    name.textContent="Bard"; 
    text.textContent="Bard's are intuned with music and have advantages on performance checks.";
    }
    else if (clickCount === 3) {
    pic.src = "Images/Cleric.jpg";
    name.textContent="Cleric";
    text.textContent="Cleric's are natural healers and have a wide range of healing magic";    
    }
        else if (clickCount === 4) {
    pic.src = "Images/Fighter.jpg";
    name.textContent="Fighter";
    text.textContent="Fighter's are skilled in combat and have the ability to attack again through second wind";
    }
         else if (clickCount === 5) {
    pic.src = "Images/Barbarian.jpg";
    name.textContent="Barbarian";
    text.textContent="Barbarian's are warriors who love to battle and have the ability rage";
    }
         else if (clickCount === 6) {
    pic.src = "Images/Monk.jpg";
    name.textContent="Monk";
    text.textContent="Monk's are proficient in hand to hand combat although most are pacifists and fight only when threatened";
    }
         else if (clickCount === 7) {
    pic.src = "Images/Ranger.jpg";
    name.textContent="Ranger";
    text.textContent="Ranger's are experts in traveling in the wilderness and are proficient in survival checks";
    }
      else if (clickCount === 8) {
    pic.src = "Images/Rogue.jpg";
    name.textContent="Rogue";
    text.textContent="Rogue's move in the shadows and are great when stealth is needed or if something needs to be stolen";
    }
      else if (clickCount === 9) {
    pic.src = "Images/Wizard.jpg";
    name.textContent="Wizard";
    text.textContent="Wizard's are proficient in all things magic but align more lawful in the type of magic they use";
    }
      else if (clickCount === 10) {
    pic.src = "Images/Warlock.jpg";
    name.textContent="Warlock";
    text.textContent="Warlock's are magic users that mainly focus on power and chaos";
    }
      else if (clickCount === 11) {
    pic.src = "Images/Sorcerer.jpg";
    name.textContent="Sorcerer";
    text.textContent="Sorcerer's are born with magic abilities and don't require study to learn spells";
    }
      else if (clickCount === 12) {
      location.reload();
    }
})