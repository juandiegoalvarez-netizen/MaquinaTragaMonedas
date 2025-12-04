angular.module("JuegoBingo", [])
.controller("ControladorJuegoBingo", function($scope, $timeout){

    
    $scope.simbolos = [
        "imagenes/bar.jpg",
        "imagenes/campana.jpg",
        "imagenes/cereza.jpg",
        "imagenes/limon.jpg",
        "imagenes/siete.jpg"
    ];

    
    $scope.imagenes = [
        $scope.simbolos[0],
        $scope.simbolos[1],
        $scope.simbolos[2]
    ];

   
    $scope.estadisticas = {
        ganadas: 0,
        casi: 0,
        perdidas: 0
    };

    
    const generarSimbolo = () =>
        $scope.simbolos[Math.floor(Math.random() * $scope.simbolos.length)];

    
    const evaluar = (a, b, c) => {
        if (a === b && b === c) return "GANASTE";
        if (a === b || a === c || b === c) return "CASI";
        return "PERDISTE";
    };

    
    const colorSegun = (r) => ({
        "GANASTE": "verde",
        "CASI": "amarillo",
        "PERDISTE": "rojo"
    }[r]);

   
    const animacion = () => {
        
        let iteraciones = 10;
        const loop = () => {
            $scope.imagenes = [
                generarSimbolo(),
                generarSimbolo(),
                generarSimbolo()
            ];
            if(--iteraciones > 0)
                $timeout(loop, 60);
        };
        loop();
    };

    
    $scope.girar = function(){

        animacion(); 

        $timeout(() => {

            
            const a = generarSimbolo();
            const b = generarSimbolo();
            const c = generarSimbolo();

            console.log("Salida real:", a, b, c);

            $scope.imagenes = [a, b, c];

            const resultado = evaluar(a, b, c);

            $scope.mensaje = resultado;
            $scope.colorResultado = colorSegun(resultado);

            
            if (resultado === "GANASTE") $scope.estadisticas.ganadas++;
            else if (resultado === "CASI") $scope.estadisticas.casi++;
            else $scope.estadisticas.perdidas++;

        }, 600); 
    };

});
