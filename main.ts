function Grunhir () {
    custom.forWithStep(10, 90, 1, function (Abrirbaca) {
        robotbit.Servo(robotbit.Servos.S8, Abrirbaca)
        basic.pause(50)
    })
    basic.pause(100)
}
robotbit.Servo(robotbit.Servos.S8, 10)
basic.forever(function () {
    Grunhir()
})
