# Issues e PRs no Jenkins (seed)

Seed e fallback do feed de open source. `scripts/fetch-github.mjs` usa este arquivo só quando a
API do GitHub falha e ainda não existe um `public/data/github.json` anterior.
`npm run data:seed` gera o JSON só a partir daqui.

Formato: uma linha por item. `estado` = aberto, mergeado ou fechado. Datas em ISO 8601 (UTC).
`papel` = author (PR do Igor), assignee (issue atribuída a ele), reviewer ou participant.
Também funcionam linhas soltas que tenham a URL completa do PR ou da issue e a data de criação em ISO.

Montado a partir da API do GitHub em 2026-12-18.

| tipo | repo | número | título | estado | criado | fechado | mergeado | papel |
|---|---|---|---|---|---|---|---|---|
| pr | artifactdeployer-plugin | 198 | Record what a failed deployment already copied, to delete it with the build | aberto | 2026-12-18T09:32:34Z | - | - | author |
| pr | artifactdeployer-plugin | 197 | Share the remote artifact deletion between the build step and the post-build action | mergeado | 2026-12-18T09:28:20Z | 2026-12-18T10:07:20Z | 2026-12-18T10:07:20Z | author |
| pr | artifactdeployer-plugin | 191 | Delete the remote artifacts of a build even when the deployment is wrapped | mergeado | 2026-12-18T02:41:10Z | 2026-12-18T03:47:15Z | 2026-12-18T03:47:15Z | author |
| pr | artifactdeployer-plugin | 190 | Remove the empty folders of a deployment when its build is deleted | mergeado | 2026-12-18T01:30:08Z | 2026-12-18T01:40:37Z | 2026-12-18T01:40:37Z | author |
| pr | artifactdeployer-plugin | 183 | Add an integration test that deploys on the controller and on an agent | mergeado | 2026-12-17T03:53:22Z | 2026-12-17T04:03:00Z | 2026-12-17T04:03:00Z | author |
| issue | artifactdeployer-plugin | 196 | Publish the first CD release once release credentials are provisioned | fechado | 2026-12-18T07:53:35Z | 2026-12-18T10:36:54Z | - | participant |
| issue | artifactdeployer-plugin | 194 | Share the remote artifact deletion loop between builder and publisher | fechado | 2026-12-18T04:23:28Z | 2026-12-18T10:07:21Z | - | assignee |
| issue | artifactdeployer-plugin | 193 | Clean up remote files copied by a deployment that failed partway | aberto | 2026-12-18T04:23:24Z | - | - | assignee |
| issue | artifactdeployer-plugin | 192 | Update ReadMe (docs) | fechado | 2026-12-18T02:57:40Z | 2026-12-18T05:28:33Z | - | participant |
| issue | artifactdeployer-plugin | 178 | [JENKINS-67699] artifactoryDeployer plugin in Jenkins 2.319.2 fails with java 'does not provide enough names' errors | fechado | 2022-01-28T18:03:43Z | 2026-12-17T04:03:01Z | - | participant |
| issue | artifactdeployer-plugin | 174 | [JENKINS-58211] ArtifactDeployer fails with java.lang.NoClassDefFoundError: Could not initialize class org.jruby.ext.posix.Linux64HeapFileStat | fechado | 2019-06-26T14:09:26Z | 2026-12-17T04:20:32Z | - | participant |
| issue | artifactdeployer-plugin | 169 | [JENKINS-37349] ArtifactDeployer Delete remote artifacts when the build is deleted doesn't delete empty folders and folders with ignored files | fechado | 2016-08-11T15:10:45Z | 2026-12-18T01:40:38Z | - | assignee |
| issue | artifactdeployer-plugin | 157 | [JENKINS-26109] Artifact Deployer doesn't delete artifacts when used in combination with Flexible Publisher | fechado | 2014-12-17T02:28:37Z | 2026-12-18T03:47:16Z | - | assignee |
