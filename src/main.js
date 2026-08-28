import Chart from 'chart.js/auto';
let tyousijson = null;
const tyousiupdatebutton = document.getElementById("tyousiupdate");
const bodytyousiselect = document.getElementById("bodytyousiselect");
const kokorotyousiselect = document.getElementById("kokorotyousiselect");
const tyousiupdatekettei = document.getElementById("tyousiupdatekettei");
const kiroku = document.getElementById("kiroku");
const home = document.getElementById("home");

function DataUpdate()
{
  const tyousidata = localStorage.getItem("tyousi");
  if(tyousidata !== null)
  {
    tyousijson = JSON.parse(tyousidata);
  } else {
    tyousijson = {
      body: {
        date: [],
        tyousi: []
      },
      kokoro: {
        date: [],
        tyousi: []
      }
    }
  }
}

DataUpdate();

function ChartUpdate()
{
  if(tyousijson !== null)
  {
    const bodytyousicanvas = document.getElementById("bodytyousi");
    new Chart(bodytyousicanvas, {
      type: 'line',
      data: {
        labels: tyousijson.body.date,
        datasets: [{
          label: '体の調子',
          data: tyousijson.body.tyousi,
          borderColor: '#499649',
          tension: 0.3
        }]
      }
    });

    const kokorotyousicanvas = document.getElementById("kokorotyousi");
    new Chart(kokorotyousicanvas, {
      type: 'line',
      data: {
        labels: tyousijson.kokoro.date,
        datasets: [{
          label: '心の調子',
          data: tyousijson.kokoro.tyousi,
          borderColor: '#cd318f',
          tension: 0.3
        }]
      }
    });
  } else {
    return "tyousiupdate failed";
  }
}

ChartUpdate()

tyousiupdatebutton.onclick = function()
{
  kiroku.hidden = false;
  home.hidden = true;
}

tyousiupdatekettei.onclick = function()
{
  let date = new Date();
  tyousijson.body.date = date;
  tyousijson.body.tyousi.push(Number(bodytyousiselect.value));
  tyousijson.kokoro.date = date;
  tyousijson.kokoro.tyousi.push(Number(kokorotyousiselect.value));
  kiroku.hidden = true;
  home.hidden = false;
  localStorage.setItem("tyousi", JSON.stringify(tyousijson));
  ChartUpdate();
}

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("/sw.js");
}