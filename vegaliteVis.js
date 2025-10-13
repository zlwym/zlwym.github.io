async function render(){
    const gameData = await d3.csv("data/videogames_long.csv");

    const bubbleChart = vl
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

        const view = await vegaEmbed("#view", bubbleChart).view;
        view.run();

    const lineGraph = vl
        .markLine()
        .data(gameData)
        .encode(
            vl.x().field("year"),
            vl.y().count("platform"),
            vl.color().field("genre")
        )
        .width("container")
        .height(400)
        .toSpec();

        const view2 = await vegaEmbed("#view2", lineGraph).view2;
        view2.run();

}

render();