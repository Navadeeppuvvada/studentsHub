document.addEventListener("DOMContentLoaded", () => {
    const timetable = [
        {
            day: "Mon",
            periods: [
                "-", "-",
                ["25AD2102L-L", "M121"], ["25AD2102L-L", "M121"],
                ["25MT1306L-T", "M121"], ["25MT1306L-T", "M121"],
                "-",
                ["25CS2101-P", "C307"], ["25CS2101-P", "C307"],
                ["25EC2206L-L", "C409"], ["25EC2206L-L", "C409"]
            ]
        },
        {
            day: "Tue",
            periods: [
                ["25BR3002-P", "R104A"], ["25BR3002-P", "R104A"],
                "-", "-",
                ["25SC2006L-L", "S409A"], ["25SC2006L-L", "S409A"],
                "-",
                ["25CS2101L-S", "C221B2"], ["25CS2101L-S", "C221B2"],
                ["25EC2206L-S", "S414"], ["25EC2206L-S", "S414"]
            ]
        },
        {
            day: "Wed",
            periods: [
                ["25BR3001-P", "M101"], ["25BR3001-P", "M101"],
                ["25MT1306L-L", "S518"], ["25MT1306L-L", "S518"],
                ["25AD2102L-P", "S519"], ["25AD2102L-P", "S519"],
                "-",
                ["25AD2102L-L", "M114"], ["25CS2102-L-L", "M114"],
                "-", "-"
            ]
        },
        {
            day: "Thu",
            periods: [
                ["25BR3001-P", "M101"], ["25BR3001-P", "M101"],
                ["25SC2006L-S", "M102"], ["25SC2006L-S", "M102"],
                ["25EC2206L-S", "R301B"], ["25EC2206L-S", "R301B"],
                "-",
                ["25CS2102L-P", "C221B1"], ["25CS2102L-P", "C221B1"],
                ["25SP2116L-S", "YOGA CENTRE"], ["25SP2116L-S", "YOGA CENTRE"]
            ]
        },
        {
            day: "Sat",
            periods: [
                ["25BR3002-P", "M204"], ["25BR3002-P", "M204"],
                ["25CS2102L-L", "C521B1"], ["25CS2102L-L", "C521B1"],
                ["25CS2101L-S", "L302"], ["25CS2101L-S", "L302"],
                "-",
                ["25SC2006L-S", "L303"], ["25SC2006L-S", "L303"],
                "-", "-"
            ]
        }
    ];
    const body = document.getElementById("timetable-body");

    timetable.forEach(({ day, periods }) => {
        const row = document.createElement("tr");
        const dayCell = document.createElement("th");
        dayCell.scope = "row";
        dayCell.textContent = day;
        row.append(dayCell);

        periods.forEach(period => {
            const cell = document.createElement("td");
            if (period === "-") {
                cell.textContent = "-";
            } else {
                const [course, room] = period;
                const courseCode = document.createElement("span");
                courseCode.className = "timetable-course";
                courseCode.textContent = course;

                const section = document.createElement("span");
                section.textContent = "S-1";

                const location = document.createElement("span");
                location.textContent = `RoomNo-${room}`;
                cell.append(courseCode, section, location);
            }
            row.append(cell);
        });

        body.append(row);
    });
});
