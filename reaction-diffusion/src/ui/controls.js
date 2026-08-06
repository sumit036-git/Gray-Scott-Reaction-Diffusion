import { Parameters } from "../simulation/parameters.js";

export function setupControls(renderer, gui = null) {

    window.addEventListener("keydown", (event) => {

        switch (event.key.toLowerCase()) {

            // Pause / Resume
            case " ":
                event.preventDefault();
                renderer.paused = !renderer.paused;
                console.log(
                    renderer.paused
                        ? "Simulation Paused"
                        : "Simulation Running"
                );
                break;

            // Reset Simulation
            case "r":
                renderer.simulation.initialize(renderer.mesh);
                console.log("Simulation Reset");
                break;

            // Increase Speed
            case "+":
            case "=":
                Parameters.iterations++;
                console.log("Iterations:", Parameters.iterations);
                break;

            // Decrease Speed
            case "-":
            case "_":
                Parameters.iterations = Math.max(
                    1,
                    Parameters.iterations - 1
                );
                console.log("Iterations:", Parameters.iterations);
                break;

            // Toggle GUI
            case "g":

                if (gui) {

                    if (gui._hidden) {

                        gui.show();

                    } else {

                        gui.hide();

                    }

                }

                break;

            // Fullscreen
            case "f":

                if (!document.fullscreenElement) {

                    renderer.canvas.requestFullscreen();

                } else {

                    document.exitFullscreen();

                }

                break;

            // Screenshot
            case "s": {

                const link = document.createElement("a");

                link.download = "gray-scott.png";

                link.href = renderer.canvas.toDataURL("image/png");

                link.click();

                break;
            }

        }

    });

}