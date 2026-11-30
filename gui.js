const gui = new lil.GUI({
    title:"Forces simulation"});
obj = {
    showForces: false,
    showAcceleration: false,
	mass: 50,
    pushForce:50,
	pushBox: function() { 
      z=z*-1//We multiplied it by -1 because it can also  be used as an off switch now because if you hit the button again it will go back to the original value 
    }
}
gui.add( obj, 'pushBox' ).name("Start and pause simulation");
gui.add( obj, 'mass', 50, 300,5 ).name("Mass (Kg)");
gui.add( obj, 'pushForce', 50, 1000,5 ).name("Push force (N)");
gui.add( obj, 'showForces' ).name("Show forces");
gui.add( obj, 'showAcceleration' ).name("Show Acceleration");
