function printHello(event){
    console.log("Hello");
    console.log(event);
}

function printBye(){
    console.log("Bye!")
}

function handleDblClick(){
    console.log("you double clicked!");
}

function Button(){
    return(
        <div>
            <button onClick={printHello}>click me!</button>
            <p onMouseOver={printBye}>Lorem ipsum dolor sit amet consectetur adipisicing elit. Esse, ut nemo amet blanditiis velit modi debitis ratione. Ducimus dicta blanditiis soluta debitis, perspiciatis maxime, eos veniam cupiditate saepe quo perferendis.
            Ea neque, laudantium labore cumque libero modi sit quae error necessitatibus sed cupiditate sunt earum praesentium quidem ex consectetur at optio incidunt facilis quas possimus saepe, eos quisquam! Facere, nobis?
            Recusandae repellendus perferendis facere dignissimos inventore aspernatur eum maxime ullam blanditiis aut impedit neque enim, rerum magnam. Consequatur, eveniet, eius accusantium delectus illo, nostrum cupiditate et adipisci itaque libero magnam.</p>
            <button onDoubleClick={handleDblClick}>double click me!</button>
        </div>
    );
}

export default Button;