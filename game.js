
  const game_sec = document.getElementById('game_sec')
  const x1 = document.getElementById('p1-x')
  const o1 = document.getElementById('p1-o')
  const x2 = document.getElementById('p2-x')
  const o2 = document.getElementById('p2-o')
  let p1 = null
  let p2 = null
  const player2 = document.getElementById("player2");
  const next = document.getElementById('next')
  const p1win = document.getElementById('p1win')
  const p2win = document.getElementById('p2win')
  const Restart = document.getElementById('Restart')
  const Restart1 = document.getElementById('Restart1')
  const click_play = document.getElementById('click_play')
  const startbtn = document.getElementById('startbtn')
  const choosearea = document.getElementById('choose')
  const game_area = document.getElementById('game-area')
  const winmsg = document.getElementById('winmsg')
  const win_msg = document.getElementById('win_msg')
  const draw = document.getElementById('draw')
  const drawcount= document.getElementById('drawcount')
  p1count = 0
  p2count = 0
  dcount = 0
  //improvised by teacher
  let isGameOver = false;
  let moves = 0;

  


  click_play.addEventListener('click', function () {
    choosearea.style.display = 'flex'
    const audio1 = document.createElement('audio');
    audio1.autoplay = true;
    audio1.id = "startsong"
    const source = document.createElement('source');
    source.src = 'gamemenu.mp3';
    source.type = 'audio/mpeg';

    audio1.appendChild(source);
    document.body.appendChild(audio1);
    click_play.style.display = 'none'
  });



  function choose() {
    const audio = document.createElement('audio');
    audio.autoplay = true;
    

    const source = document.createElement('source');
    source.src = 'selection.mp3';
    source.type = 'audio/mpeg';

    audio.appendChild(source);
    document.body.appendChild(audio);

    if (x1.checked) {
      o2.checked = true;
      x2.disabled = true;
      o2.disabled = true;
      p1 = 'X'
      p2 = 'O'
      startbtn.style.display = 'flex';
    } else if (o1.checked) {
      x2.checked = true;
      o2.disabled = true;
      x2.disabled = true;
      p1 = 'O'
      p2 = 'X'
      startbtn.style.display = 'flex';
    }
    currentPlayer = p1;
    
    
  }

  

  startbtn.addEventListener('click', function () {
    if(x1.checked || x2.checked)
    {const audio = document.createElement('audio');
    audio.autoplay = true;

    const source = document.createElement('source');
    source.src = 'gamesong.mp3';
    source.type = 'audio/mpeg';

    audio.appendChild(source);
    document.body.appendChild(audio);


    
    choosearea.style.display = 'none'
    game_area.style.display = 'flex'

    const startsong = document.getElementById('startsong');
    if (startsong) {
      startsong.pause();
      startsong.currentTime = 0;
    }
  }
  })

  const area = document.querySelectorAll(".area")

  for (let i = 0; i < area.length; i++) {
    area[i].addEventListener('click', function () {
      if (area[i].innerText === '' && isGameOver === false) {
        area[i].innerText = currentPlayer;
        moves++;


        if (area[0].innerText === p1 && area[1].innerText === p1 && area[2].innerText === p1) {
          // alert('p1 wins')
          ++p1count
          p1win.innerText = p1count
          winmsg.style.display = 'flex'
          isGameOver = true;
          const audio = document.createElement('audio');
          audio.autoplay = true;
          const source = document.createElement('source');
          source.src = 'win.wav';
          source.type = 'audio/wav';

          audio.appendChild(source);
          document.body.appendChild(audio);

          win_msg.innerText = currentPlayer +' Wins'

        }
        else if (area[0].innerText === p2 && area[1].innerText === p2 && area[2].innerText === p2) {
          // alert('p2 wins')
          ++p2count
          p2win.innerText = p2count
          winmsg.style.display = 'flex'
          isGameOver = true;
          const audio = document.createElement('audio');
          audio.autoplay = true;
          const source = document.createElement('source');
          source.src = 'win.wav';
          source.type = 'audio/wav';

          audio.appendChild(source);
          document.body.appendChild(audio);
          win_msg.innerText = currentPlayer+' Wins'
        }
        else if (area[0].innerText === p1 && area[3].innerText === p1 && area[6].innerText === p1) {
          // alert('p1 wins')
          ++p1count
          p1win.innerText = p1count
          winmsg.style.display = 'flex'
          isGameOver = true;
          const audio = document.createElement('audio');
          audio.autoplay = true;
          const source = document.createElement('source');
          source.src = 'win.wav';
          source.type = 'audio/wav';

          audio.appendChild(source);
          document.body.appendChild(audio);
          win_msg.innerText = currentPlayer+' Wins'
        }
        else if (area[0].innerText === p2 && area[3].innerText === p2 && area[6].innerText === p2) {
          // alert('p2 wins')
          ++p2count
          p2win.innerText = p2count
          winmsg.style.display = 'flex'
          isGameOver = true;
          const audio = document.createElement('audio');
          audio.autoplay = true;
          const source = document.createElement('source');
          source.src = 'win.wav';
          source.type = 'audio/wav';

          audio.appendChild(source);
          document.body.appendChild(audio);
          win_msg.innerText = currentPlayer+' Wins'
        }
        else if (area[3].innerText === p1 && area[4].innerText === p1 && area[5].innerText === p1) {
          // alert('p1 wins')
          ++p1count
          p1win.innerText = p1count
          winmsg.style.display = 'flex'
          isGameOver = true;
          const audio = document.createElement('audio');
          audio.autoplay = true;
          const source = document.createElement('source');
          source.src = 'win.wav';
          source.type = 'audio/wav';

          audio.appendChild(source);
          document.body.appendChild(audio);
          win_msg.innerText = currentPlayer+' Wins'
        }
        else if (area[3].innerText === p2 && area[4].innerText === p2 && area[5].innerText === p2) {
          // alert('p2 wins')
          ++p2count
          p2win.innerText = p2count
          winmsg.style.display = 'flex'
          isGameOver = true;
          const audio = document.createElement('audio');
          audio.autoplay = true;
          const source = document.createElement('source');
          source.src = 'win.wav';
          source.type = 'audio/wav';

          audio.appendChild(source);
          document.body.appendChild(audio);
          win_msg.innerText = currentPlayer+' Wins'
        }
        else if (area[2].innerText === p1 && area[5].innerText === p1 && area[8].innerText === p1) {
          // alert('p2 wins')
          ++p1count
          p2win.innerText = p2count
          winmsg.style.display = 'flex'
          isGameOver = true;
          const audio = document.createElement('audio');
          audio.autoplay = true;
          const source = document.createElement('source');
          source.src = 'win.wav';
          source.type = 'audio/wav';

          audio.appendChild(source);
          document.body.appendChild(audio);
          win_msg.innerText = currentPlayer+' Wins'
        }
        else if (area[2].innerText === p2 && area[5].innerText === p2 && area[8].innerText === p2) {
          // alert('p2 wins')
          ++p2count
          p2win.innerText = p2count
          winmsg.style.display = 'flex'
          isGameOver = true;
          const audio = document.createElement('audio');
          audio.autoplay = true;
          const source = document.createElement('source');
          source.src = 'win.wav';
          source.type = 'audio/wav';

          audio.appendChild(source);
          document.body.appendChild(audio);
          win_msg.innerText = currentPlayer+' Wins'
        }
        else if (area[6].innerText === p1 && area[7].innerText === p1 && area[8].innerText === p1) {
          // alert('p1 wins')
          ++p1count
          p1win.innerText = p1count
          winmsg.style.display = 'flex'
          isGameOver = true;
          const audio = document.createElement('audio');
          audio.autoplay = true;
          const source = document.createElement('source');
          source.src = 'win.wav';
          source.type = 'audio/wav';

          audio.appendChild(source);
          document.body.appendChild(audio);
          win_msg.innerText = currentPlayer+' Wins'
        }
        else if (area[6].innerText === p2 && area[7].innerText === p2 && area[8].innerText === p2) {
          // alert('p2 wins')
          ++p2count
          p2win.innerText = p2count
          winmsg.style.display = 'flex'
          isGameOver = true;
          const audio = document.createElement('audio');
          audio.autoplay = true;
          const source = document.createElement('source');
          source.src = 'win.wav';
          source.type = 'audio/wav';

          audio.appendChild(source);
          document.body.appendChild(audio);
          win_msg.innerText = currentPlayer+' Wins'
        }
        else if (area[0].innerText === p1 && area[4].innerText === p1 && area[8].innerText === p1) {
          // alert('p1 wins')
          ++p1count
          p1win.innerText = p1count
          winmsg.style.display = 'flex'
          isGameOver = true;
          const audio = document.createElement('audio');
          audio.autoplay = true;
          const source = document.createElement('source');
          source.src = 'win.wav';
          source.type = 'audio/wav';

          audio.appendChild(source);
          document.body.appendChild(audio);
          win_msg.innerText = currentPlayer+' Wins'
        }
        else if (area[0].innerText === p2 && area[4].innerText === p2 && area[8].innerText === p2) {
          // alert('p2 wins')
          ++p2count
          p2win.innerText = p2count
          winmsg.style.display = 'flex'
          isGameOver = true;
          const audio = document.createElement('audio');
          audio.autoplay = true;
          const source = document.createElement('source');
          source.src = 'win.wav';
          source.type = 'audio/wav';

          audio.appendChild(source);
          document.body.appendChild(audio);
          win_msg.innerText = currentPlayer+' Wins'
        }
        else if (area[2].innerText === p1 && area[4].innerText === p1 && area[6].innerText === p1) {
          // alert('p1 wins')
          ++p1count
          p1win.innerText = p1count
          winmsg.style.display = 'flex'
          isGameOver = true;
          const audio = document.createElement('audio');
          audio.autoplay = true;
          const source = document.createElement('source');
          source.src = 'win.wav';
          source.type = 'audio/wav';

          audio.appendChild(source);
          document.body.appendChild(audio);
          win_msg.innerText = currentPlayer+' Wins'
        }
        else if (area[2].innerText === p2 && area[4].innerText === p2 && area[6].innerText === p2) {
          // alert('p2 wins')
          ++p2count
          p2win.innerText = p2count
          winmsg.style.display = 'flex'
          isGameOver = true;
          const audio = document.createElement('audio');
          audio.autoplay = true;
          const source = document.createElement('source');
          source.src = 'win.wav';
          source.type = 'audio/wav';

          audio.appendChild(source);
          document.body.appendChild(audio);
          win_msg.innerText = currentPlayer+' Wins'
        }
        else if (area[1].innerText === p1 && area[4].innerText === p1 && area[7].innerText === p1) {
          // alert('p1 wins')
          ++p1count
          p1win.innerText = p1count
          winmsg.style.display = 'flex'
          isGameOver = true;
          const audio = document.createElement('audio');
          audio.autoplay = true;
          const source = document.createElement('source');
          source.src = 'win.wav';
          source.type = 'audio/wav';

          audio.appendChild(source);
          document.body.appendChild(audio);
          win_msg.innerText = currentPlayer+' Wins'
        }
        else if (area[1].innerText === p2 && area[4].innerText === p2 && area[7].innerText === p2) {
          // alert('p2 wins')
          ++p2count
          p2win.innerText = p2count
          winmsg.style.display = 'flex'
          isGameOver = true;
          const audio = document.createElement('audio');
          audio.autoplay = true;
          const source = document.createElement('source');
          source.src = 'win.wav';
          source.type = 'audio/wav';

          audio.appendChild(source);
          document.body.appendChild(audio);
          win_msg.innerText = currentPlayer+' Wins'
        }



        else if (moves === 9) {
           ++dcount
          drawcount.innerText = dcount
          Restart.style.display = 'block'
          isGameOver = true;
          const audio = document.createElement('audio');
          audio.autoplay = true;
          const source = document.createElement('source');
          source.src = 'draw.wav';
          source.type = 'audio/wav';

          audio.appendChild(source);
          document.body.appendChild(audio);
          draw.style.display='flex'

        }

        if (currentPlayer === p1) {
          const audio = document.createElement('audio');
          audio.autoplay = true;

          const source = document.createElement('source');
          source.src = 'xplayer.wav';
          source.type = 'audio/wav';

          audio.appendChild(source);
          document.body.appendChild(audio);

          currentPlayer = p2;
        } else {
          const audio = document.createElement('audio');
          audio.autoplay = true;

          const source = document.createElement('source');
          source.src = 'oplayer.mp3';
          source.type = 'audio/mpeg';

          audio.appendChild(source);
          document.body.appendChild(audio);


          currentPlayer = p1;
        }
      }
    });
  }
  Restart.addEventListener('click', function () {
    for (let i = 0; i < area.length; i++) {
      area[i].innerText = "";
    }
    currentPlayer = p1;
    isGameOver = false;
    moves = 0;
    winmsg.style.display = 'none';
  });
  Restart1.addEventListener('click', function () {
    for (let i = 0; i < area.length; i++) {
      area[i].innerText = "";
    }
    currentPlayer = p1;
    isGameOver = false;
    moves = 0;
    draw.style.display = 'none';
  });
