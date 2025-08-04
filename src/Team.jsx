import { useState } from "react"

export default function Team(){
    const [teamCount, setTeamPlayer] = useState(11);

    const teamStyle = {
            border: '2px solid #a020f0a2',
            margin: '15px',
            paddiing: '15px',
            borderRadius: '15px',   
        }

    const handleAddPlayer = () => {
        let newTeamPlayer = teamCount + 1;

        setTeamPlayer(newTeamPlayer);
    }

    return (
        <div style={teamStyle}>
            <h3>Players: {teamCount}</h3>
            <button className="m-b-20" onClick={handleAddPlayer}>Add player</button>
        </div>
    )
}