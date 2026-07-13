function translateToNorse(inputText){

    const words = inputText.split(" ");
    let step = inputText.split(/[aeiouäöü]+/).join('ö');
    step = step.split(/[AEIOUÄÖÜ]+/).join('Ö');
    step = step.split('y').join('ü');
    step = step.split('Y').join('Ü');

    return step;
}