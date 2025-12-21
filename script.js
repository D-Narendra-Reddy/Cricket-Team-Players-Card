const cricketTeam = {
  team: "India",
  year: 2025,
  headCoach: "Gautam Gambhir",
  players: [
    { name: "Virat Kohli", position: "batsman", isCaptain: true},
    { name: "Rohit Sharma", position: "batsman", isCaptain: false },
    { name: "Shubman Gill", position: "batsman", isCaptain: false },
    { name: "KL Rahul", position: "wicket-keeper", isCaptain: false },
    { name: "Shreyas Iyer", position: "batsman", isCaptain: false },
    { name: "Hardik Pandya", position: "all-rounder", isCaptain: false },
    { name: "Ravindra Jadeja", position: "all-rounder", isCaptain: false },
    { name: "Axar Patel", position: "all-rounder", isCaptain: false },
    { name: "Jasprit Bumrah", position: "bowler", isCaptain: false },
    { name: "Mohammed Shami", position: "bowler", isCaptain: false },
    { name: "Mohammed Siraj", position: "bowler", isCaptain: false },
    { name: "Kuldeep Yadav", position: "bowler", isCaptain: false },
    { name: "Yuzvendra Chahal", position: "bowler", isCaptain: false },
    { name: "Ishan Kishan", position: "wicket-keeper", isCaptain: false },
    { name: "Suryakumar Yadav", position: "batsman", isCaptain: false }
  ]
};

const teamE1=document.querySelector("#team");
const yearE1=document.querySelector("#year");
const headCoachE1=document.querySelector("#headcoach");
const playerCardsEl = document.querySelector("#player-cards");
const playersSelect = document.querySelector("#players");


teamE1.textContent=cricketTeam.team;
yearE1.textContent=cricketTeam.year;
headCoachE1.textContent=cricketTeam.headCoach;

function displayPlayers(playerList){
    playerCardsEl.innerHTML="";

    playerList.forEach(player => {
        const card=document.createElement("div");
        card.classList.add("player-card");

        if(player.isCaptain){
            card.classList.add("captain");
        }

        const nameEl = document.createElement("h2");
        nameEl.textContent = player.isCaptain ? `${player.name} (Captain)` : player.name;

        const positionEl = document.createElement("p");
        positionEl.textContent = `Position: ${player.position}`;


        card.appendChild(nameEl);
        card.appendChild(positionEl);
        playerCardsEl.appendChild(card);
    });
}

displayPlayers(cricketTeam.players);

playersSelect.addEventListener("change",(e)=>{
    const selectedValue=e.target.value;

    if(selectedValue==="all"){
        displayPlayers(cricketTeam.players);
    }else{
        const filteredPlayers=cricketTeam.players.filter(
            player => player.position===selectedValue
        );
        displayPlayers(filteredPlayers)
    }
})