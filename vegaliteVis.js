async function render(){
    const gameData = await d3.csv("data/videogames_long.csv");

    const vlSpec = vl
        .markCircle()
        .data(gameData)
        .encode(
            vl.x().fieldN("platform"),
            vl.y().fieldN("genre"),
            vl.size().count("global_sales")
        )
        .width("container")
        .height(400)
        .toSpec();

        const view = await vegaEmbed("#view", vlSpec).view;
        view.run();

}

render();