import { useState } from 'react';

export default function Mural() {
const [tweets, setTweets] = useState(["Estudando muito!"]);
const [novoTweet, setNovoTweet] = useState("React é show");

const enviarTweet = () => {
// ✅ ESCREVA ABAIXO A SOLUÇÃO CORRETA EM UMA ÚNICA LINHA
// Usando o Spread Operator (...) para o Estado "tweets":
setTweets([...tweets, novoTweet]);
setNovoTweet("");




};

return <button onClick={enviarTweet}>Postar</button>;
}