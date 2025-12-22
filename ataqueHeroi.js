class Heroi{
	constructor(nome,idade,tipo){
    	this.nome = nome
      	this.idade = idade
      	this.tipo = tipo
  }

	atacar(){
    	let ataque
    	switch(this.tipo){
	        case "mago":
	            ataque = "magia"
	        break
	        	
	        case "guerreiro":
	            ataque = "espada"
	        break
	            
	        case "monje":
	            ataque = "artes marciais"
	        break
	            
	        case "ninja":
	            ataque = "shuriken"
	        break
        }
        
        console.log(`o ${this.tipo} ${this.nome}(Level ${this.idade}) atacou usando ${ataque}`)
    }
}

const herois = [
	["André",19,"guerreiro"],
	["Bruna",21,"mago"],
  ["Cecília",35,"ninja"],
  ["Douglas",27,"monje"]
]

for(let i=0;i<4;i++){
	const nomeHeroi = herois[i][0] 
  const idadeHeroi = herois[i][1]
  const tipoHeroi = herois[i][2]
	const heroi = new Heroi(nomeHeroi,idadeHeroi,tipoHeroi)
	
  heroi.atacar()
}
