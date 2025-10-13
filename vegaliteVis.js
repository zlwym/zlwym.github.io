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

        await vegaEmbed("#vis1", vlSpec)

        const vlSpec2 = vl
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

        await vegaEmbed("#vis2", vlSpec2);

}

render();