async function render(){
    const data = await d3.csv("data/videogames_long.csv");

    const vlSpec = vl
        .markBar()
        .data(data)
        .encode(
            vl.y().fieldN("platform").sort("-x"),
            vl.x().fieldQ("global_sales").aggregate("sum")
        )
        .width("container")
        .height(400)
        .toSpec();

        const view = await vegaEmbed("#view", vlSpec).view;
        view.run();
}

render();