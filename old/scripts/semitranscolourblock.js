if (!W.EDIT_MODE){
  runOnLoad(function(){

    [].forEach.call(document.querySelectorAll('.semiTransColourblock'), function(target){

      //Get the background colour of the colourblock
      colourblock = target.querySelector('.wColourblock');
      colourblockStyle = window.getComputedStyle(colourblock);
      flatColour = colourblockStyle.getPropertyValue('background-color');

      // Get the length of the background colour string, minus one for cutting the end bracket off
      cutPoint = flatColour.length - 1;

      //Create a string containing the background colour, make it transparent and apply it
      newColour = 'rgba' + flatColour.slice(3,cutPoint) + ', 0.75)';
      colourblock.style.background = newColour;


    });
  })
}