import { useEffect, useRef } from 'react';
import { mountStaffWizard } from './intake/staff-wizard';
import './intake/renatus-step-2.css';

export default function RenatusStep2Intake() {
  const root = useRef(null);
  useEffect(() => mountStaffWizard(root.current), []);

  return (
    <div className="renatus-step-2" ref={root}>
      <h1>Renatus Step 2 intake</h1>
      <p className="lead">Use the client’s Step 1 reference to track decisions and evidence through App Store preparation.</p>

      <section className="instructions" aria-labelledby="instructions-title">
        <div className="instructions-head">
          <h2 id="instructions-title">What Renatus needs to do</h2>
          <button type="button" className="metadata-jump" id="instructions-checklist" hidden>
            App Store field checklist
          </button>
        </div>
        <ol className="steps">
          <li>
            <h3>1. Kickoff and account setup</h3>
            <p>Assign an owner. Confirm the publishing account, personal data use and health features. For new client organisation enrolment, check D‑U‑N‑S using the legal entity name.</p>
            <nav className="links" aria-label="Apple account setup links">
              <a href="https://developer.apple.com/enroll/duns-lookup/" target="_blank" rel="noopener">D‑U‑N‑S lookup (sign-in)</a>
              <a href="https://developer.apple.com/help/account/membership/D-U-N-S/" target="_blank" rel="noopener">D‑U‑N‑S help</a>
              <a href="https://developer.apple.com/programs/enroll/" target="_blank" rel="noopener">Developer enrolment</a>
              <a href="https://developer.apple.com/help/app-store-connect/manage-your-team/add-and-edit-users" target="_blank" rel="noopener">Invite Renatus</a>
            </nav>
          </li>
          <li>
            <h3>2–3. Build verification and legal approval</h3>
            <p>Verify what the release build and its SDKs collect, share, retain and delete. Draft the privacy policy and terms, get client approval and check the live links.</p>
            <nav className="links" aria-label="Apple privacy and health links">
              <a href="https://developer.apple.com/help/app-store-connect/manage-app-information/manage-app-privacy" target="_blank" rel="noopener">App Privacy</a>
              <a href="https://developer.apple.com/health-fitness/" target="_blank" rel="noopener">Health and fitness</a>
              <a href="https://developer.apple.com/app-store/review/guidelines/" target="_blank" rel="noopener">App Review Guidelines</a>
            </nav>
          </li>
          <li>
            <h3>4–5. Listing and App Review</h3>
            <p>Prepare listing copy and device screenshots. Complete age, privacy and applicable health disclosures. Test review access and clear release blockers.</p>
            <nav className="links" aria-label="App Store submission links">
              <a href="https://appstoreconnect.apple.com/" target="_blank" rel="noopener">App Store Connect</a>
              <a href="https://developer.apple.com/help/app-store-connect/create-an-app-record/add-a-new-app" target="_blank" rel="noopener">Create app record</a>
              <a href="https://developer.apple.com/help/app-store-connect/reference/app-information/screenshot-specifications" target="_blank" rel="noopener">Screenshot specs</a>
              <a href="https://developer.apple.com/help/app-store-connect/manage-app-information/set-an-app-age-rating" target="_blank" rel="noopener">Age rating</a>
              <a href="https://developer.apple.com/help/app-review/before-submitting-for-review/complete-review/" target="_blank" rel="noopener">App Review access and notes</a>
              <a href="https://developer.apple.com/help/app-store-connect/manage-submissions-to-app-review/submit-an-app" target="_blank" rel="noopener">Submission steps</a>
            </nav>
          </li>
        </ol>
      </section>

      <section className="staff-bar" id="staff-auth" aria-labelledby="staff-auth-heading">
        <div className="staff-bar-head">
          <h2 id="staff-auth-heading">Renatus staff access</h2>
          <p className="hint" id="staff-session-note">Sign in with your Renatus staff account to open and save intakes in Supabase.</p>
        </div>
        <form id="staff-signin-form" className="staff-signin" method="post" noValidate hidden>
          <label>Staff email <input id="staff-email" name="email" type="email" autoComplete="username" placeholder="name@renatusco.com" /></label>
          <label>Password <input id="staff-password" name="password" type="password" autoComplete="current-password" /></label>
          <button type="submit" className="secondary" id="staff-signin-button">Sign in</button>
        </form>
        <div id="staff-signed-in" className="staff-signed-in" hidden>
          <p id="staff-identity"></p>
          <button type="button" className="secondary" id="staff-signout-button">Sign out</button>
        </div>
        <p className="hint" id="staff-auth-status" role="status"></p>
        <p className="hint error" id="staff-auth-error" role="alert" hidden></p>
      </section>

      <form className="workbench" id="step-2" method="post" noValidate hidden>
        <details className="project" id="project-summary" open>
          <summary>Step 1 handoff</summary>
          <label>Intake reference
            <input id="project-ref" name="reference" placeholder="e.g. 00000000-0000-4000-8000-000000000000" aria-describedby="reference-hint reference-error" />
          </label>
          <div className="project-switch">
            <button type="button" className="secondary" id="open-intake">Open intake</button>
          </div>
          <p className="hint" id="reference-hint">Enter a Step 1 reference to load the client submission and staff draft from Supabase.</p>
          <p className="hint error" id="reference-error" role="alert" hidden></p>
          <p className="hint" id="revision-meta" hidden></p>
          <label>App name <input id="project-name" name="appName" /></label>
          <label>Client business <input id="project-brand" name="brandName" /></label>
          <label>Client contact <input id="project-contact" name="contactName" /></label>
          <details className="client-handoff" id="client-submission" hidden>
            <summary>Original Step 1 submission</summary>
            <dl className="handoff-list" id="client-submission-list"></dl>
          </details>
        </details>

        <div className="sheet">
          <nav aria-label="Wizard stages"><ol className="progress" id="wizard-progress"></ol></nav>

          <section className="banner banner-info" id="draft-recovery-banner" role="region" aria-labelledby="recovery-heading" hidden>
            <h2 id="recovery-heading">Local draft found in this tab</h2>
            <p id="recovery-message"></p>
            <details id="recovery-details">
              <summary>Review local draft answers</summary>
              <ul id="recovery-diff-list"></ul>
            </details>
            <div className="banner-actions">
              <button type="button" className="secondary" id="apply-local-draft">Apply local draft</button>
              <button type="button" className="secondary" id="dismiss-local-draft">Dismiss local draft</button>
            </div>
          </section>

          <section className="banner banner-error" id="save-feedback-banner" role="alert" hidden>
            <p id="save-feedback-message"></p>
            <details id="conflict-details" hidden>
              <summary>Review differences with server revision</summary>
              <ul id="conflict-diff-list"></ul>
            </details>
            <div className="banner-actions" id="conflict-actions" hidden>
              <button type="button" className="secondary" id="reload-latest-revision">Reload latest revision</button>
            </div>
          </section>

          <section className="stage" id="kickoff-panel" aria-labelledby="kickoff-heading">
            <div className="stage-header">
              <p className="stage-count">Step 1 of 5</p>
              <h2 className="stage-heading" id="kickoff-heading" tabIndex={-1}>Kickoff and Apple account</h2>
              <p className="hint">Assign the owner, capture the client’s plans and record the account setup. The Apple links above cover D‑U‑N‑S, enrolment and access.</p>
            </div>
            <fieldset>
              <legend>Publishing setup</legend>
              <div className="grid">
                <label>Renatus owner <input name="owner" id="owner" /></label>
                <label>Publishing account
                  <select name="account" id="account">
                    <option value="">Confirm at kickoff</option><option value="client_org">Client organisation</option>
                    <option value="client_individual">Client individual account</option><option value="renatus">Renatus account</option>
                  </select>
                </label>
                <div className="wide" data-field-slot="publishing-account"></div>
                <dl className="launch-scope wide" aria-label="Launch scope">
                  <div><dt>Distribution</dt><dd data-scope-summary="distribution-method"></dd></div>
                  <div><dt>Storefronts</dt><dd data-scope-summary="availability"></dd></div>
                  <div><dt>Targets</dt><dd data-scope-summary="target-devices"></dd></div>
                  <div><dt>Monetisation</dt><dd data-scope-summary="monetization-price-schedule"></dd></div>
                  <div><dt>Content rights</dt><dd data-scope-summary="content-rights"></dd></div>
                </dl>
                <label className="wide">Launch scope notes
                  <textarea name="scope" id="scope" rows={2} placeholder="Exceptions and dependencies"></textarea>
                </label>
              </div>
            </fieldset>
            <fieldset id="organisation" hidden disabled>
              <legend>Client organisation enrolment</legend>
              <div className="grid">
                <label>Legal entity name <input name="legalEntity" id="legal-entity" /></label>
                <label>Enrolment status
                  <select name="enrolment" id="enrolment">
                    <option value="">Confirm status</option><option>Active organisation</option><option>Enrolment in progress</option>
                    <option>Needs organisation enrolment</option><option>Needs individual-to-organisation conversion</option>
                  </select>
                </label>
                <div className="wide" data-field-slot="org-enrollment-status"></div>
                <label>D‑U‑N‑S status
                  <select name="dunsStatus" id="duns-status">
                    <option value="">Confirm status</option><option>Lookup needed</option><option>Request submitted</option>
                    <option>Confirmed</option><option>Not applicable</option>
                  </select>
                </label>
                <label>D‑U‑N‑S number, if available
                  <input name="dunsNumber" id="duns-number" inputMode="numeric" maxLength={9} aria-describedby="duns-hint" />
                  <span className="hint" id="duns-hint">Nine digits for the legal entity.</span>
                </label>
                <label>Account Holder email <input name="accountHolder" id="account-holder" inputMode="email" /></label>
                <label>Apple Developer Team ID <input name="teamId" id="team-id" /></label>
                <div className="wide" data-field-slot="account-holder-team-duns"></div>
              </div>
            </fieldset>
            <fieldset>
              <legend>Privacy and health discovery</legend>
              <div className="grid">
                <div className="wide" data-intake-slot="personal-data-kickoff"></div>
                <div className="wide" data-intake-slot="data-purposes"></div>
                <div className="wide" data-field-slot="health-fitness-medical"></div>
                <label className="wide">Additional kickoff notes <input id="open" name="open" /></label>
              </div>
            </fieldset>
            <fieldset>
              <legend>Open questions</legend>
              <div id="questions"></div>
              <button type="button" className="secondary" id="add-question">Add question</button>
            </fieldset>
            <div className="stage-fields" data-fields="kickoff"></div>
          </section>

          <section className="stage" id="build-panel" aria-labelledby="build-heading" hidden>
            <div className="stage-header">
              <p className="stage-count">Step 2 of 5</p>
              <h2 className="stage-heading" id="build-heading" tabIndex={-1}>Build verification</h2>
              <p className="hint">Record what the release build actually does. Changing its identifier reopens build-dependent checks and preserves their notes.</p>
            </div>
            <fieldset>
              <legend>Build verification</legend>
              <div className="grid">
                <label>Release build <input id="build" name="build" /></label>
                <label>Data findings
                  <select id="findings" name="findings"><option value="">Choose a status</option><option>Pending verification</option><option>Verified against release build</option></select>
                </label>
                <div className="wide" data-field-slot="build"></div>
                <div className="wide" data-intake-slot="data-verification"></div>
                <div className="wide" data-intake-slot="build-tests"></div>
              </div>
            </fieldset>
            <div className="stage-fields" data-fields="build"></div>
          </section>

          <section className="stage" id="legal-panel" aria-labelledby="legal-heading" hidden>
            <div className="stage-header">
              <p className="stage-count">Step 3 of 5</p>
              <h2 className="stage-heading" id="legal-heading" tabIndex={-1}>Legal approval</h2>
              <p className="hint">Record the client’s approval of each version and check the live links. Update the current version or flag a material change to reopen approval.</p>
            </div>
            <fieldset>
              <legend>Privacy policy</legend>
              <div className="grid">
                <label className="wide">Policy draft or notes <input id="privacy" name="privacy" /></label>
                <label>Current policy version <input id="privacy-version" name="privacyVersion" /></label>
                <label>Client-approved policy version <input id="privacy-approved-version" name="privacyApprovedVersion" /></label>
                <label>Policy approval date <input type="date" id="privacy-approved-date" name="privacyApprovedDate" /></label>
                <label>Policy approval evidence <input id="privacy-approval-evidence" name="privacyApprovalEvidence" /></label>
                <div className="checks wide"><label><input type="checkbox" name="privacyReapproval" id="privacy-reapproval" /> Policy needs revised client approval</label></div>
              </div>
            </fieldset>
            <fieldset>
              <legend>Terms of service</legend>
              <div className="grid">
                <label className="wide">Terms draft or notes <input id="terms" name="terms" /></label>
                <label>Current terms version <input id="terms-version" name="termsVersion" /></label>
                <label>Client-approved terms version <input id="terms-approved-version" name="termsApprovedVersion" /></label>
                <label>Terms approval date <input type="date" id="terms-approved-date" name="termsApprovedDate" /></label>
                <label>Terms approval evidence <input id="terms-approval-evidence" name="termsApprovalEvidence" /></label>
                <label className="wide">Live terms URL <input id="terms-url" name="termsUrl" inputMode="url" /></label>
                <div className="checks wide"><label><input type="checkbox" name="termsReapproval" id="terms-reapproval" /> Terms need revised client approval</label></div>
                <label className="wide">Shared approval record or notes <input id="approval" name="approval" /></label>
              </div>
            </fieldset>
            <div className="stage-fields" data-fields="legal"></div>
          </section>

          <section className="stage" id="listing-panel" aria-labelledby="listing-heading" hidden>
            <div className="stage-header">
              <p className="stage-count">Step 4 of 5</p>
              <h2 className="stage-heading" id="listing-heading" tabIndex={-1}>App Store listing</h2>
              <p className="hint">Draft the app record and listing copy early. Check the final assets, ratings and disclosures against the release build.</p>
            </div>
            <fieldset>
              <legend>App Store Connect</legend>
              <div className="grid">
                <label>App Store Connect record URL <input id="store-record" name="storeRecord" inputMode="url" /></label>
                <label>Support URL <input id="support" name="support" inputMode="url" /></label>
                <div className="wide" data-field-slot="support-url"></div>
                <div className="wide" data-intake-slot="listing-assets"></div>
                <div className="checks wide">
                  <label><input id="listing" type="checkbox" name="listing" /> Listing and screenshots ready</label>
                  <label><input id="age" type="checkbox" name="age" /> Age rating completed</label>
                  <label><input id="disclosures" type="checkbox" name="disclosures" /> App Privacy completed</label>
                </div>
                <label>Applicable health declarations
                  <select id="health-declarations" name="healthDeclarations">
                    <option value="">Confirm scope</option><option>Pending</option><option>Completed</option><option>Not applicable</option>
                  </select>
                </label>
              </div>
            </fieldset>
            <div className="stage-fields" data-fields="listing"></div>
          </section>

          <section className="stage" id="review-panel" aria-labelledby="review-heading" hidden>
            <div className="stage-header">
              <p className="stage-count">Step 5 of 5</p>
              <h2 className="stage-heading" id="review-heading" tabIndex={-1}>App Review and handoff</h2>
              <p className="hint">Test the review flow on the release build and resolve applicable blockers before handoff.</p>
            </div>
            <fieldset>
              <legend>App Review and release handoff</legend>
              <div className="grid">
                <label>Reviewer access
                  <select name="signin" id="signin"><option value="">Choose an access option</option><option>Yes, demo login required</option><option>No, open access</option></select>
                </label>
                <div className="checks"><label><input id="review-tested" type="checkbox" name="reviewTested" /> Reviewer access tested on release build</label></div>
                <div className="wide" data-field-slot="demo-account"></div>
                <label className="wide">Review verification evidence <input id="review-evidence" name="reviewEvidence" placeholder="Test run or evidence reference" /></label>
                <div className="wide" data-field-slot="review-notes"></div>
                <div className="wide" data-intake-slot="release-blockers"></div>
                <label>Blocker status
                  <select name="blockersState" id="blockers-state"><option value="">Confirm blocker status</option><option value="open">Blockers open</option><option value="cleared">All applicable blockers cleared</option></select>
                </label>
                <label>Submission owner <input id="signoff-owner" name="signoffOwner" /></label>
              </div>
            </fieldset>
            <div className="stage-fields" data-fields="review"></div>
            <section className="review-card" aria-labelledby="handoff-heading">
              <h2 id="handoff-heading">Handoff summary</h2>
              <p id="handoff-state"></p>
              <div id="handoff-issues"></div>
            </section>
          </section>

          <section className="stage" id="metadata-panel" aria-labelledby="metadata-heading" hidden>
            <div className="stage-header">
              <h2 className="stage-heading" id="metadata-heading" tabIndex={-1}>App Store field checklist</h2>
              <button type="button" className="metadata-jump" id="return-stage">Return to current stage</button>
            </div>
            <p className="hint" id="catalog-coverage"></p>
            <p className="hint">Find a field by name or filter by when it needs checking.</p>
            <div className="metadata-filters">
              <label>Find a field <input id="metadata-search" type="search" placeholder="e.g. Bundle ID or screenshots" /></label>
              <label>When to check it
                <select id="metadata-timing">
                  <option value="all">All fields</option>
                  <option value="plan">Plan before the build</option>
                  <option value="build">Verify on the release build</option>
                </select>
              </label>
            </div>
            <p className="hint" id="metadata-results" role="status"></p>
            <div id="metadata-fields"></div>
          </section>

          <footer className="footer">
            <output id="status" role="status"></output>
            <div className="actions">
              <button type="button" className="secondary" id="open-checklist">Full field checklist</button>
              <button type="button" className="secondary" id="back">Back</button>
              <button type="submit" className="secondary" id="save-draft">Save</button>
              <button type="button" className="save" id="continue">Continue</button>
            </div>
          </footer>
        </div>
      </form>
    </div>
  );
}
