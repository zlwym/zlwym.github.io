async function render(){
    const gameData = await d3.csv("data/videogames_long.csv");
    const gameData2 = await d3.csv("data/videogames_wide.csv");

    // visualization 1

    const vlSpec = vl
        .markCircle()
        .title("Video Game Sales by Genre and Platform")
        .data(gameData)
        .encode(
            vl.x().fieldN("platform").title("Platform"),
            vl.y().fieldN("genre").title("Genre"),
            vl.size().sum("sales_amount").title("Sales in Millions of Units"),
            vl.tooltip().sum("sales_amount")
        )
        .width("container")
        .height(400)
        .toSpec();

        await vegaEmbed("#vis1", vlSpec)

        // visualization 2

        const vlSpec2 = vl
            .markLine()
            .title("Video Game Sales by Genre Over Time")
            .data(gameData)
            .encode(
                vl.x().field("year").title("Year"),
                vl.y().sum("sales_amount").title("Sales in Millions of Units"),
                vl.color().field("genre").title("Genre"),
                vl.tooltip().field("genre")
            )
            .width("container")
            .height(400)
            .toSpec();

        await vegaEmbed("#vis2", vlSpec2);

        const vlSpec4 = vl
            .markLine()
            .title("Video Game Sales by Platform Over Time")
            .data(gameData)
            .encode(
                vl.x().field("year").title("Year"),
                vl.y().sum("sales_amount").title("Sales in Millions of Units"),
                vl.color().field("platform").title("Platform"),
                vl.tooltip().field("platform")
            )
            .width("container")
            .height(400)
            .toSpec();

        await vegaEmbed("#vis4", vlSpec4);

        // visualization 3

        const vlSpec3 = vl
            .markBar()
            .title("Video Game Sales by Platform and Region")
            .data(gameData)
            .transform(
                vl.calculate(
                    `datum.sales_region === 'jp_sales' ? 'Japan' : 
                     datum.sales_region === 'eu_sales' ? 'Europe' :
                     datum.sales_region === 'na_sales' ? 'North America' :
                     datum.sales_region === 'other_sales' ? 'Other' :
                     'Category: ' + datum.sales_region`
                ).as("Region")

            )
            .encode(
                vl.x().fieldN("platform").title("Platform").sort("-y"),
                vl.y().sum("sales_amount").title("Sales in Millions of Units"),
                vl.color().field("Region"),
                vl.tooltip([
                    {title: "Region:", field: "customTooltip"},
                ]).sum("sales_amount")
            )
            .width("container")
            .height(500)
            .toSpec();

            await vegaEmbed("#vis3", vlSpec3)

            // visualization 4

            const vlSpec5 = vl
            .markLine()
            .title("Video Game Sales in North America by Genre")
            .data(gameData2)
            .encode(
                vl.x().field("Year"),
                vl.y().sum("NA_Sales").title("Sales in Millions of Units"),
                vl.color().field("Genre"),
                vl.tooltip().field("Genre")
            )
            .width("container")
            .height(400)
            .toSpec();

        await vegaEmbed("#vis5", vlSpec5);

        const vlSpec6 = vl
            .markLine()
            .title("Video Game Sales in Europe by Genre")
            .data(gameData2)
            .encode(
                vl.x().field("Year"),
                vl.y().sum("EU_Sales").title("Sales in Millions of Units"),
                vl.color().field("Genre"),
                vl.tooltip().field("Genre")
            )
            .width("container")
            .height(400)
            .toSpec();

        await vegaEmbed("#vis6", vlSpec6);

        const vlSpec7 = vl
            .markLine()
            .title("Video Game Sales in Japan by Genre")
            .data(gameData2)
            .encode(
                vl.x().field("Year"),
                vl.y().sum("JP_Sales").title("Sales in Millions of Units"),
                vl.color().field("Genre"),
                vl.tooltip().field("Genre")
            )
            .width("container")
            .height(400)
            .toSpec();

        await vegaEmbed("#vis7", vlSpec7);



}

render();