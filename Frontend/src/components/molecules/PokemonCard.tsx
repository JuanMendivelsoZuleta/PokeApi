import type { Pokemon } from "../../types/Pokemon";

type Props = {
    pokemon: Pokemon;
};

export const PokemonCard = ({ pokemon }: Props) => {
    return (
        <div
            style={{
                background: "#ffffff",
                padding: 20,
                borderRadius:12,
                boxShadow:"0 4px 12px rgba(0,0,0,0.1",
                maxWidth: 350,
            }}
        >
            {/*imagen oficial*/}
            <img 
            src={pokemon.image} 
            alt={pokemon.name} 
            style={{width: "100%", objectFit: "contain"}}
            />
            {/* Nombre capitalizado*/}
            <h2 style={{textTransform: "capitalize"}}>
                #{pokemon.id} {pokemon.name}
            </h2>
            {/*Tipos*/}
            <div>
                {pokemon.types.map((type) => 
                <span
                    key= {type}
                    style={{
                        marginRight: 8,
                        padding: "4px, 8px",
                        background: "#eee",
                        borderRadius: 6,
                        fontSize: 12,
                    }}
                >
                    {type}
                </span>
                )}
            </div>
            {/*Status*/}
            <div style={{ marginTop: 12}}>
                <p>HP: {pokemon.stats.hp}</p> 
                <p>Attack: {pokemon.stats.attack}</p> 
                <p>Defense: {pokemon.stats.defense}</p> 
                <p>Speed: {pokemon.stats.speed}</p> 
            </div>

            {/*Datos fisicos*/}
            <div style={{ marginTop: 12, fontSize: 12}}>
                Height: {pokemon.height} | Width: {pokemon.weight}
            </div>
        </div>
    )
}