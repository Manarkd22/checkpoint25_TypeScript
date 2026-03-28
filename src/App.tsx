import { useEffect } from "react";

// Interface Vehicule
interface Vehicule {
  make: string;
  model: string;
  year: number;
  start(): void;
}

// Classe Voiture qui implémente Vehicule
class Voiture implements Vehicule {
  make: string;
  model: string;
  year: number;

  constructor(make: string, model: string, year: number) {
    this.make = make;
    this.model = model;
    this.year = year;
  }

  
  
  start(): void {
    console.log("Car engine started");
  }
}



function App() {
  useEffect(() => {
    const car1 = new Voiture("Toyota", "Corolla", 2022);
    car1.start();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Check console </h1>
    </div>
  );
}

export default App;