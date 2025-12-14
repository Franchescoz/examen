import Image from "next/image";
import styles from "./page.module.css";
import InventoryManager from "./InventoryManager";
import ScoreAccumulator from "./ScoreAccumulator";
import UnitConverter from "./UnitConverter";
import PasswordToggle from "./PasswordToggle";
import ProductFilter from "./ProductFilter";
import MultiOptionPanel from "./MultiOptionPanel";
import LengthValidator from "./LengthValidator";
import FactorialCalculator from "./FactorialCalculator";
import ButtonGenerator from "./ButtonGenerator";
import ProfileSelector from "./ProfileSalector";
const perfiles=[
  {id:1 , nombre:"Juan", foto:"juan.png" ,rol:"Administrador"},
  {id:2 , nombre:"Juana", foto:"bills.png" ,rol:"Gerente"},
  {id:3 , nombre:"Pedro", foto:"black.png" ,rol:"Oficinista"},
  {id:4 , nombre:"Petra", foto:"golden_freezer.png" ,rol:"Jefa de departamento"},
]
export default function Home() {
  return (
    <div >
      <h1>Ejercicio 25</h1>
      <ProfileSelector perfiles={perfiles}/>
      <h1>Ejercicio 24</h1>
      <ButtonGenerator/>
      <h1>Ejercicio 23</h1>
      <FactorialCalculator/>
      <h1>Ejercicio 22</h1>
      <LengthValidator/>
      <h1>Ejercicio 21</h1>
      <MultiOptionPanel/>
      <h1>Ejercicio 20</h1>
      <ProductFilter/>
       <h1>Ejercicio 19</h1>
      <PasswordToggle/>
      <h1>Ejercicio 18</h1>
      <UnitConverter/>
      <h1>Ejercicio 17</h1>
      <ScoreAccumulator/>
      <h1>Ejercicio 16</h1>
     <InventoryManager/>
    </div>
  );
}
