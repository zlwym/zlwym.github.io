async function render(){
    const gameData = await d3.csv("data/videogames_long.csv");

    // visualization 1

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

        // visualization 2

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

        // visualization 3

        const vlSpec3 = vl
            .markBar()
            .data(gameData)
            .encode(
                vl.x().field("platform"),
                vl.y().count("global_sales"),
                vl.color().field("sales_region")
            )
            .width("container")
            .height(500)
            .toSpec();

            await vegaEmbed("#vis3", vlSpec3)

}

render();