export default function ListagemAntiga() {
const itens = ["Espada", "Escudo", "Poção"];

return (
<ul>
{/* ❌ ERRO: JSX não aceita laços FOR ou IF puros no escopo de retorno!
Reescreva com (.map)! */}
{itens.map((item, index) => (
<li key={index}>{item}</li>
))}
</ul>
);
}