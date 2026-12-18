/**
 * 썸원 FAQ — 구글 앱스 스크립트 웹 앱
 * 언어별 탭(ko/ja/en/…)과 '경로' 탭을 읽어 HTML에 주입합니다.
 * (Netlify·웹에 게시 불필요. 시트는 비공개로 둬도 됨)
 *
 * 설치:
 *  1) FAQ 구글 시트 열기 → 확장 프로그램 → Apps Script
 *  2) Code.gs 내용을 이 파일로 교체
 *  3) HTML 파일 'Index' 에 Index.html 내용 붙여넣기
 *  4) 배포 → 새 배포 → 웹 앱 / 액세스: 모든 사용자(또는 조직 내)
 *  * 수정 후에는 '배포 관리 → 새 버전'으로 재배포해야 반영됩니다. (…/dev 는 저장 즉시 반영)
 */

var SHEET_ID = '1cTLRUzQ42yOek-IV3XggosKJMNAAX-yCWWq7A_M2zpQ';
var LANG_TABS = ['ko','ja','en','tw','es','de','fr','vi','th'];
var PATH_TAB  = '경로';

function doGet() {
  var ss = SpreadsheetApp.openById(SHEET_ID);
  var out = { langs: {}, paths: [] };

  LANG_TABS.forEach(function(name){
    var sh = ss.getSheetByName(name);
    if (sh) {
      var v = sh.getDataRange().getValues();
      if (v && v.length > 1) out.langs[name] = v;   // 헤더 외 1행 이상일 때만
    }
  });

  var ps = ss.getSheetByName(PATH_TAB);
  if (ps) out.paths = ps.getDataRange().getValues();

  var t = HtmlService.createTemplateFromFile('Index');
  t.data = JSON.stringify(out).replace(/</g, '\\u003c');

  return t.evaluate()
    .setTitle('썸원 자주 묻는 질문')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}
