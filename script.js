
// 탄소 배출 계수 - 고야문화 및 포스코 뉴스룸 기준
const carbonFactors = {
    // 전자기기 (kg-CO2/시간) - 고야문화 기사 기준
    appliances: {
        washer: 0.956,     // 세탁기 (956g/시간)
        refrigerator: 0.359, // 냉장고 (359g/시간)
        tv: 0.143,         // TV (143g/시간)
        aircon: 1.434,     // 에어컨 (1434g/시간)
        ricecooker: 0.717, // 전기밥솥 (717g/시간)
        fluorescent: 0.048  // 형광등 (48g/시간)
    },
    // 교통수단 (kg-CO2/km) - 포스코 뉴스룸 기준 (1인 1km 이동)
    transport: {
        airplane: 0.285,   // 비행기 (국내선 기준)
        car: 0.155,       // 자가용 (승용차)
        subway: 0.014,    // 지하철
        bus: 0.027        // 버스 (시내버스)
    }
};

function calculateCarbon() {
    // 전자기기 사용량 가져오기 (시간)
    const washerHours = parseFloat(document.getElementById('washer').value) || 0;
    const refrigeratorHours = parseFloat(document.getElementById('refrigerator').value) || 0;
    const tvHours = parseFloat(document.getElementById('tv').value) || 0;
    const airconHours = parseFloat(document.getElementById('aircon').value) || 0;
    const ricecookerHours = parseFloat(document.getElementById('ricecooker').value) || 0;
    const fluorescentHours = parseFloat(document.getElementById('fluorescent').value) || 0;

    // 교통수단 이용거리 가져오기
    const airplaneKm = parseFloat(document.getElementById('airplane').value) || 0;
    const carKm = parseFloat(document.getElementById('car').value) || 0;
    const subwayKm = parseFloat(document.getElementById('subway').value) || 0;
    const busKm = parseFloat(document.getElementById('bus').value) || 0;

    // 전자기기 CO2 계산 (kg-CO2)
    const appliancesCO2 = 
        washerHours * carbonFactors.appliances.washer +
        refrigeratorHours * carbonFactors.appliances.refrigerator +
        tvHours * carbonFactors.appliances.tv +
        airconHours * carbonFactors.appliances.aircon +
        ricecookerHours * carbonFactors.appliances.ricecooker +
        fluorescentHours * carbonFactors.appliances.fluorescent;

    // 교통수단 CO2 계산 (kg-CO2)
    const transportCO2 = 
        airplaneKm * carbonFactors.transport.airplane +
        carKm * carbonFactors.transport.car +
        subwayKm * carbonFactors.transport.subway +
        busKm * carbonFactors.transport.bus;

    // 총 CO2 계산
    const totalCO2 = appliancesCO2 + transportCO2;

    // 한국 평균 대비 비율 계산 (2024년 기준 일평균 30.4kg)
    const koreanAverage = 30.4; // kg 단위
    const percentageVsAverage = ((totalCO2 / koreanAverage) * 100).toFixed(1);
    
    // 결과 표시
    document.getElementById('appliancesCO2').textContent = `${appliancesCO2.toFixed(3)} kg-CO2`;
    document.getElementById('transportCO2').textContent = `${transportCO2.toFixed(3)} kg-CO2`;
    document.getElementById('totalCO2').textContent = `${totalCO2.toFixed(3)} kg-CO2 (한국 평균 대비 ${percentageVsAverage}%)`;

    // 제안사항 생성
    const suggestion = generateSuggestion(totalCO2, appliancesCO2, transportCO2);
    document.getElementById('suggestion').textContent = suggestion;

    // 결과 영역 표시
    const resultDiv = document.getElementById('result');
    resultDiv.classList.add('show');
    resultDiv.scrollIntoView({ behavior: 'smooth' });
}

function generateSuggestion(total, appliances, transport) {
    let suggestion = '';
    
    // 탄소 배출량에 따른 평가 (kg 단위)
    if (total < 12) {
        suggestion = '🌟 훌륭합니다! 매우 낮은 탄소 발자국을 유지하고 계시네요!';
    } else if (total < 20) {
        suggestion = '👍 양호한 수준입니다. ';
        if (appliances > transport) {
            suggestion += '에너지 절약 습관을 더욱 늘려보세요.';
        } else {
            suggestion += '대중교통 이용을 더욱 늘려보세요.';
        }
    } else if (total < 30) {
        suggestion = '⚠️ 평균 수준입니다. 개선이 필요합니다. ';
        if (appliances > transport) {
            suggestion += '사용하지 않는 가전제품의 플러그를 뽑고, 에어컨 온도를 적정하게 유지하세요.';
        } else {
            suggestion += '가까운 거리는 도보나 자전거, 먼 거리는 대중교통을 이용해보세요.';
        }
    } else {
        suggestion = '🚨 높은 탄소 발자국입니다! 적극적인 개선이 필요합니다. ';
        if (appliances > transport) {
            suggestion += '에너지 효율이 높은 가전제품으로 교체하고, 대기전력을 완전히 차단하세요.';
        } else {
            suggestion += '대중교통, 카풀, 친환경차 이용을 적극 검토해보세요.';
        }
    }
    
    // 탄소 배출량 절약 조언
    suggestion += '\n\n💡 탄소 절약 TIP: ';
    suggestion += '냉장고 문 자주 열지 않기, 세탁기는 찬물로 사용하기, ';
    suggestion += 'TV 밝기 조절하기, 에어컨 필터 청소하기, ';
    suggestion += '가까운 거리 걷기, 대중교통 이용하기로 지구를 지켜주세요! 🌍';
    
    return suggestion;
}

// 입력값 검증
document.addEventListener('DOMContentLoaded', function() {
    const timeInputs = document.querySelectorAll('#washer, #refrigerator, #tv, #aircon, #ricecooker, #fluorescent');
    const distanceInputs = document.querySelectorAll('#airplane, #car, #subway, #bus');
    
    // 시간 입력 검증 (0-24시간)
    timeInputs.forEach(input => {
        input.addEventListener('input', function() {
            if (this.value < 0) this.value = 0;
            if (this.value > 24) this.value = 24;
        });
        
        input.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                calculateCarbon();
            }
        });
    });
    
    // 거리 입력 검증 (0 이상)
    distanceInputs.forEach(input => {
        input.addEventListener('input', function() {
            if (this.value < 0) this.value = 0;
        });
        
        input.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                calculateCarbon();
            }
        });
    });
});
