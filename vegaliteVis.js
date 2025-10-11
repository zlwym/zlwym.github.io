async function render(){
    const gameData = await d3.csv("data/videogames_long.csv");

    const vlSpec = vl
        .markBar()
        .data(gameData)
        .encode(
            vl.y().fieldN("platform"),
            vl.x().fieldQ("global_sales").aggregate("sum")
        )
        .width("container")
        .height(400)
        .toSpec();

        const view = await vegaEmbed("#view", vlSpec).view;
        view.run();

}

render();