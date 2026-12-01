(function(){
  var form=document.querySelector('[data-route-planner]');
  if(!form)return;
  var result=document.querySelector('[data-route-result]');
  var title=document.querySelector('[data-route-title]');
  var kicker=document.querySelector('[data-route-kicker]');
  var first=document.querySelector('[data-route-first]');
  var field=document.querySelector('[data-route-field]');
  var next=document.querySelector('[data-route-next]');
  var links=document.querySelector('[data-route-links]');
  var status=document.querySelector('[data-route-status]');
  var plans={
    hospital:{label:'병원·약국 방문',intro:'아이와 이동하는 진료·약국 방문 전 확인 순서',first:['오늘 진료·접수 가능 여부를 기관 공식 채널에서 확인','증상과 방문 대상에 맞는 병원·약국 위치를 지도에서 비교','주차·도보·대기공간과 귀가 동선을 함께 확인'],field:['접수 마감과 진료과를 전화 또는 공식 페이지에서 재확인','처방전이 필요한 경우 주변 약국 운영 여부와 이동 시간을 확인','응급 증상이면 일반 방문 계획보다 119·응급의료포털 안내를 우선'],next:'방문 전 최신 운영시간은 공식 원문에서 다시 확인하세요.',links:[['/health','병원·약국 가이드'],['/map-search?filter=hospital','지도에서 병원 찾기'],['/posts/health-weekend-pharmacy','야간·휴일 약국']]},
    kids:{label:'아이 등원·하교',intro:'학교·도서관·돌봄을 한 번에 확인하는 가족 동선',first:['등하교 시간과 실제 보행·차량 동선을 먼저 확인','비 오는 날 대체 공간과 화장실·휴식 장소를 함께 선택','하교 후 도서관·학원·귀가 순서를 한 줄로 정리'],field:['학교·시설 운영과 신청 조건을 공식 페이지에서 재확인','보호자 인계가 필요한 경우 시간과 연락처를 미리 준비','아이 컨디션에 따라 이동 구간을 줄일 수 있는 대체 경로를 저장'],next:'학교 일정과 시설 운영은 학기·기관 공지에 따라 달라질 수 있습니다.',links:[['/kids','아이생활 가이드'],['/school-roadmap','학교·등원 확인'],['/public-facilities','공공 생활시설']]},
    weekend:{label:'주말 나들이·외식',intro:'주차·화장실·실내 대체까지 포함한 가족 외출 계획',first:['목적지와 주차 위치를 먼저 정하고 도보 이동을 확인','아이 연령·날씨·혼잡도를 고려해 실내 대체지를 준비','식사·카페·공원 순서를 이동거리 기준으로 배치'],field:['운영시간·휴무·예약·입장 조건을 공식 채널에서 재확인','유모차·화장실·주차 가능 여부를 방문 전 확인','비가 오거나 대기가 길 때 갈 수 있는 두 번째 장소를 저장'],next:'장소 운영과 주차 상황은 방문 당일 달라질 수 있습니다.',links:[['/weekend','주말 나들이'],['/cafes','카페 가이드'],['/parking-data','주차 선택 가이드']]},
    movein:{label:'이사·입주 첫 달',intro:'입주 직후 행정·시설·생활수리를 놓치지 않는 순서',first:['전입·분리배출·관리사무소 안내를 먼저 확인','누수·전기·도어·가전 설치 상태를 사진으로 기록','학교·병원·장보기·교통을 생활권 기준으로 한 번에 점검'],field:['시설 고장과 생활수리를 사진·날짜·위치와 함께 기록','공식 A/S와 관리사무소, 일반 업체의 문의 범위를 구분','공공시설·주차·교통의 운영 조건은 최신 원문으로 재확인'],next:'입주 일정·관리규정·서비스 범위는 단지와 계약 조건에 따라 달라집니다.',links:[['/movein','입주 첫 달 가이드'],['/local-services','생활수리·가전'],['/unjeong-intro','운정 생활권 소개']]}
  };
  function checked(name){var el=form.querySelector('[name="'+name+'"]:checked');return el?el.value:'';}
  function list(items){return items.map(function(item){return '<li>'+item+'</li>';}).join('');}
  function render(){
    var plan=plans[checked('purpose')]||plans.hospital;
    var time=checked('time')||'day';
    var extra=[];
    if(form.querySelector('[name="parking"]:checked'))extra.push('주차 위치와 만차 가능성을 목적지 공식 안내·지도에서 확인');
    if(form.querySelector('[name="stroller"]:checked'))extra.push('유모차·보행약자 기준의 계단, 화장실, 실내 대체 동선 확인');
    if(form.querySelector('[name="official"]:checked'))extra.push('공식 원문 링크와 확인 날짜를 메모해 방문 직전에 다시 비교');
    if(form.querySelector('[name="backup"]:checked'))extra.push('날씨·대기·휴무에 대비한 두 번째 장소 또는 시간대 준비');
    var timeLabel={day:'평일 낮',evening:'평일 저녁',weekend:'주말'}[time]||'선택 시간대';
    title.textContent=plan.label+' · '+timeLabel;kicker.textContent=plan.intro;first.innerHTML=list(plan.first);field.innerHTML=list(plan.field.concat(extra));next.textContent=plan.next;links.innerHTML=plan.links.map(function(link){return '<a href="'+link[0]+'">'+link[1]+'</a>';}).join('');result.hidden=false;status.textContent='선택한 조건으로 생활 루트를 만들었습니다. 실시간 운영 정보는 공식 링크에서 다시 확인하세요.';result.scrollIntoView({behavior:'smooth',block:'start'});
    try{localStorage.setItem('pajuRoutePlanner',JSON.stringify({purpose:checked('purpose'),time:time,parking:!!form.querySelector('[name="parking"]:checked'),stroller:!!form.querySelector('[name="stroller"]:checked'),official:!!form.querySelector('[name="official"]:checked'),backup:!!form.querySelector('[name="backup"]:checked')}));}catch(e){}
  }
  function restore(){try{var saved=JSON.parse(localStorage.getItem('pajuRoutePlanner')||'null');if(!saved)return;var purpose=form.querySelector('[name="purpose"][value="'+saved.purpose+'"]');if(purpose)purpose.checked=true;var time=form.querySelector('[name="time"][value="'+saved.time+'"]');if(time)time.checked=true;['parking','stroller','official','backup'].forEach(function(name){var el=form.querySelector('[name="'+name+'"]');if(el)el.checked=!!saved[name];});}catch(e){}}
  form.addEventListener('submit',function(event){event.preventDefault();render();});
  var reset=form.querySelector('[data-route-reset]');if(reset)reset.addEventListener('click',function(){form.reset();result.hidden=true;status.textContent='선택을 초기화했습니다.';try{localStorage.removeItem('pajuRoutePlanner');}catch(e){}});
  var copy=document.querySelector('[data-route-copy]');if(copy)copy.addEventListener('click',function(){var text=[title.textContent,kicker.textContent,'먼저 확인할 것',first.innerText,'현장·문의 체크',field.innerText,next.innerText].join('\n');if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(text).then(function(){status.textContent='계획을 클립보드에 복사했습니다.';});}else{status.textContent='이 브라우저에서는 자동 복사를 지원하지 않습니다.';}});
  restore();
})();
