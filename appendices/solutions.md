# Phụ lục C · Lời giải và gợi ý

[Mục lục](../README.md) · [Văn bản Raw](https://raw.githubusercontent.com/stoanhoc-07/fuzzy-transform-volterra/main/appendices/solutions.md) · [Nguồn](../references.md)

Hãy viết ít nhất một dòng giải thích giả thiết trước khi so kết quả số. Các mục dưới đây theo thứ tự bài tập cuối chương.

<a id="giai-tich-thuc"></a>

## Giải tích thực

1. Tử số là $h^3(1/3-1/4)=h^3/12$. Chia tử số cho $h/2$ được $h^2/6$. Với hàm mũ, $0\le e^s-1-s\le eh^2/2$ vì $e^\xi\le e$.
2. Supremum bằng 1, không có maximum vì giảm $t$ luôn tăng giá trị. Theo liên tục, mọi mức nhỏ hơn sai số ở biên đều còn bị vượt ở vài điểm trong.

3. Dao động ở đầu trái là $1/16$, ở đầu phải $7/16=\omega_f(1/4)$. Lemma 1–2 cần chặn chung khi lấy max các ô. Lemma 3 xét $VA_i$ cho từng nón, Lemma 4 chặn tích phân trên giá. Khi tổng hợp vẫn phải theo dõi $i$.
4. Độ chênh bằng ba lần khoảng cách. Chọn hai điểm cách nhau $\min(d,1)$, thu $3\min(d,1)$.

5. $\sqrt{x+d}-\sqrt x=d/(\sqrt{x+d}+\sqrt x)$ giảm theo $x$. Đầu trái cho $\sqrt d$.
6. Chuẩn bằng $2^{-m}$ nên hội tụ đều về 0.

7. Chia đoạn nối hai điểm tại khoảng cách nhỏ hơn giữa $d$ và độ dài đoạn. Hai phần dài không quá $d,e$. Dùng tam giác rồi lấy supremum.
8. Đổi $x$ thành $-x$ cho tử số bằng đối của chính nó. Kết quả là 0.

9. Gấp hai sườn, tử bằng $2\int_0^h x^2(1-x/h)\,\mathrm dx=h^3/6$. Chia khối lượng $h$ được $h^2/6$.
10. Tam giác cho $3Nh^2=3h$. Nhân thêm bước cho $3h^2$.

11. $2h^2+(1/h-2)h^3=3h^2-2h^3$. Hai ô không làm mất bậc hai của tổng này.
12. Môđun bằng $\sqrt d$ với $d\le1$. Tỉ số $\sqrt d/d$ không bị chặn khi $d$ tiến tới 0.

13. Ở 0 hàm bằng 0, còn với $t>0$ hàm bị chặn bởi $1/(mt)$. Lấy $t=1/m$ được $1/2$ nên không hội tụ đều.
14. Chia đoạn nối $x,y$ thành $m$ đoạn bằng nhau. Tổng dao động không quá $C|x-y|^{1+\eta}m^{-\eta}$. Cho $m$ tăng vô hạn.

[Trở về Chương 1](../chapters/01-real-analysis.md)

<a id="loi-01"></a>

### Rolle, Taylor và trọng số

15. Áp dụng trên $[0,1]$ và $[1,2]$ bảo đảm hai nghiệm ở hai khoảng rời. Viết $f=(x-1)^3-(x-1)$ cho $f'=3(x-1)^2-1$. Hai nghiệm $1\pm1/\sqrt3$ đều ở trong và đa thức bậc hai không có nghiệm thứ ba.
16. Lần đầu áp dụng Rolle cho $f$ trên $[0,1]$ cho $c\in(0,1)$ với $f'(c)=0$. Ghép với $f'(0)=0$ rồi dùng Rolle cho $f'$ trên $[0,c]$. Nghiệm cần tìm nằm trong $(0,c)$. Không được đếm 0 hai lần trong giả thiết về các nghiệm phân biệt.
17. $C=[f(b)-f(0)-bf'(0)]/b^2$. Có $H(0)=H'(0)=H(b)=0$, nên lập luận bài trước trên $[0,b]$ cho $H''(\xi)=0$. Vì $H''=f''-2C$, suy ra phần dư bằng $b^2 f''(\xi)/2$.
18. Taylor cho $e^{0{,}1}-1{,}1=0{,}005e^\xi$, $0<\xi<0{,}1$. Vì $e^\xi=\sum \xi^k/k!\le\sum(0{,}1)^k=10/9$, sai số lớn hơn $0{,}005$ và nhỏ hơn $0{,}00556$. Dấu dương theo đạo hàm hai.
19. Tích phân trọng số bằng 1. Hai mômen là $2h/3,h^2/2$. Trung bình trừ $f(0)$ bằng $-4h/3+2h^2$. Tâm trọng lượng là $2h/3$ vì trung bình của $s-2h/3$ bằng 0. So với $f(2h/3)$ sai lệch còn $4(h^2/2-4h^2/9)=2h^2/9$.
20. Vì $[0,2]\subset(-1,2]$, bình phương nhận đủ các giá trị từ 0 đến 4. Ảnh là $[0,4]$. Điều kiện $1<x^2\le4$ tương đương $1<|x|\le2$, nên nghịch ảnh là $[-2,-1)\cup(1,2]$.
21. Với mêtric cảm sinh, $B_X(x,r)=X\cap(x-r,x+r)$, nên bao đóng bằng $X\cap[0,1]$. Lần lượt được $[0,1]$, $(0,1]$, $(0,1)$.

[Quay lại bài tập Chương 1](../chapters/01-real-analysis.md#luyen-01)

<a id="toan-tu"></a>

## Toán tử

1. $T$ dương, $T1=t^2/2$. Chuẩn $1/2$ đạt với hàm hằng 1.
2. Với $\|f\|\le1$, $\|Vf\|\le\ell$ và $|Vf(t)-Vf(s)|\le|t-s|$. Arzelà–Ascoli cho compact. Kết luận trích dãy con không chứa $h$ nên không cho bậc.

3. Trên $[0,1]$, $\sin(mt)$ có chuẩn không vượt 1, chuẩn đạo hàm cấp hai bằng $m^2$ khi $m\ge2$. (23), (36) lấy supremum cả trên đầu vào. (51) lấy supremum theo thời gian với nghiệm của dữ liệu đang xét.
4. Tích phân hai lũy thừa cho $1/(m+1)$ và $1/\sqrt{2m+1}$.

5. Trị tuyệt đối không vượt chuẩn đều. Hàm 1 đạt dấu bằng, nên chuẩn là 1.
6. Tổng trị tuyệt đối lớn nhất là 3. Vectơ $(1,-1)^T$ cho thành phần đầu bằng 3.

7. Từ $-1\le f\le1$ suy ra $-T1\le Tf\le T1$. Lấy supremum cho cận trên, thử $f=1$ cho chiều ngược.
8. Trên đoạn đơn vị lấy $Tf(t)=f(t)-f(0)$. Hàm đồng nhất có ảnh khác 0. Toán tử không dương, thử $1-t$.

9. Với mọi $x$, $\|ABx\|\le\|A\|\|Bx\|\le\|A\|\|B\|\|x\|$. Lấy supremum trên quả cầu đơn vị.
10. Cộng từ $m=5$ cho $(1/3)^5/(1-1/3)=1/162$.

11. Hệ lớn có $y_1=1,y_2=2+y_1/2=5/2$. Ta có $|x_1|=y_1,|x_2|=y_2$. Dấu bằng có thể xảy ra.
12. $\|(T_m-T)f\|\le\|T_m-T\|\|f\|$. Thừa số thứ hai cố định.

13. Cận trên là 2. Nối tuyến tính $-1$ tại 0 với 1 tại $1/m$ rồi giữ 1. Chuẩn là 2 nhưng $T_m f\to0$ với mọi $f$ cố định nhờ liên tục.
14. Tách $B+\delta B=B(\mathrm{Id}+B^{-1}\delta B)$. Chuỗi Neumann hội tụ vì $0{,}4<1$. Cận là $4/(1-0{,}4)=20/3$.

[Trở về Chương 2](../chapters/02-functional-analysis.md)

<a id="loi-02"></a>

### Chuẩn và điểm bất động

15. Đỉnh bằng $h$. Diện tích tam giác $h^2/2$. Tích phân bình phương $h^3/3$ nên $\|v_h\|_2=h^{3/2}/\sqrt3$. Cùng một họ có ba bậc $1,2,3/2$ lần lượt theo chuẩn cực đại, $L^1,L^2$.
16. Tổng trị tuyệt đối từng hàng là 5 và 8. Chỉ hàng hai có thể cho 8. Để tam giác đạt dấu bằng, cả ba tọa độ phải có môđun 1 và ba tích phải cùng dấu. Vậy chỉ có $(-1,1,-1)^T$ và đối của nó.
17. $x_1=1/2,x_2=3/4,x_3=5/8$ và $x^*=2/3$. Sai số $1/24$. Với $q=1/2$, cận từ bước đầu là $(1/2)^3(1/2)/(1-1/2)=1/8$. Cận lớn hơn vì cộng độ dài các bước trái dấu.
18. Trị tuyệt đối không vượt $\omega_f(h)$ với $f$ cố định, còn trên quả cầu đơn vị không vượt 2. Chọn $0<\delta<h$, nối $-1$ tại 0 với 1 tại $\delta$, sau đó giữ 1. Trung bình bằng $1-\delta/h$, do đó ảnh bằng $2-\delta/h$. Cho $\delta\downarrow0$ sau khi cố định $h$ được chuẩn 2.
19. Lấy $T_{12}=3$ và các phần tử còn lại bằng 0 trong ma trận cấp 2. Vì $T^2=0$, $(I-T)(I+T)=I=(I+T)(I-T)$. Chuẩn lớn hơn 1 không cản việc cộng chuỗi hữu hạn.
20. Từ hai tích vô hướng với $1,x$ được $c_0+c_1/2=1/3$, $c_0/2+c_1/3=1/4$. Trừ nửa dòng đầu khỏi dòng sau cho $c_1/12=1/12$, nên $c_1=1$, $c_0=-1/6$. Theo Pythagore, sai số bình phương bằng $\int_0^1 x^4\,\mathrm dx-(c_0/3+c_1/4)=1/180$.
21. Phương trình $\int_0^1(x-c)w(x)\,\mathrm dx=0$ cho $c=\int xw/\int w$. Với $w=1$ được $1/2$, còn với $w=2x$ được $(2/3)/1=2/3$.
22. Với $f_n\in V$, $f_n\to f$ đều thì $|f(0)|\le\|f-f_n\|_\infty\to0$. Mỗi $v\in V$ thỏa $\|1-v\|_\infty\ge|1-v(0)|=1$. Cả $v=0$ và $v(x)=x$ đều đạt cận 1.

[Quay lại bài tập Chương 2](../chapters/02-functional-analysis.md#luyen-02)

<a id="noi-suy"></a>

## Nội suy

1. Mọi sai số tại nút bằng 0. Giữa ô, hai hàm đầu sai 0, bình phương sai $h^2/4$, tức $1/16$ và $1/64$, tỉ số 4.
2. Trung bình bốn góc là $1/2$, max trị tuyệt đối là 3. Nếu hai hàm cùng dữ liệu, hiệu bằng 0 tại bốn góc, rồi trên hai cạnh đối diện, rồi trên mọi đoạn nối hai cạnh ấy.

3. Cần $\max_i|c_i-f(t_i)|$ hoặc max trên các đỉnh liên quan. Quy tắc đỉnh áp dụng cho hiệu hai nội suy. Với $t^2-\Pi_ht^2$, nó sẽ cho cận sai bằng 0.
4. Giải $x=(1-z)l+z(l+h)$ được $z=1/4$. Hai trọng số là $3/4,1/4$.

5. Dùng trọng số $1/4,1/2,1/4$ cho $3/8$, cao hơn tích phân đúng $1/24$.
6. Mỗi giá trị là tổ hợp lồi của hai mẫu. Chuẩn không vượt 1 và hàm 1 đạt 1.

7. Nội suy theo $s$ giữ $ts$ vì affine, rồi theo $t$ cũng vậy. Sai số bằng 0.
8. Hai lần tích phân từng phần cho sai số hình thang trừ tích phân bằng $\int_0^h x(h-x)f^{\prime\prime}(x)/2\,\mathrm dx$. Tích phân nhân bằng $h^3/12$. Cộng trên $\ell/h$ ô.

9. Hình thang bằng $h^2/2$, tích phân bằng $(c^2+(h-c)^2)/2$. Hiệu $c(h-c)$ đạt cực đại $h^2/4$.
10. Hàm affine trên mỗi ô. Nội suy và hình thang đều chính xác.

11. Trọng số bằng nhau và tổng bằng 2 nên mỗi trọng số là 1. Khớp $x^2$ cho $2z^2=2/3$. Hai nút $\pm1/\sqrt3$ tự khớp mômen lẻ.
12. Quy tắc cho $2/9$, tích phân đúng $2/5$. Chênh $8/45$ cho thấy giới hạn bậc ba.

13. Giá trị số là $2h(1-1/\sqrt3)$ thay cho $h$. Sai số tương đối $2/\sqrt3-1$ không giảm khi co giá.
14. Bình phương đa thức Lagrange thứ $j$ có bậc $2q-2$. Gauss chính xác nên $w_j$ bằng tích phân của bình phương ấy, dương.

15. Khớp ba cấp cho $\sum a_j=1,\sum ja_j=-1,\sum j^2a_j=1$. Trừ phương trình liên tiếp rồi giải cho $(6,-8,3)$.
16. Trên $[0,L]$ cần $0\le x\le L/3$. Tam giác cho $(6+8+3)\|f\|_\infty=17\|f\|_\infty$. Hệ số âm làm mất tính dương.

[Trở về Chương 3](../chapters/03-approximation.md)

<a id="loi-03"></a>

### Thiết kế lưới và cận sai số

17. $\Pi f=3/4+8/4=11/4$. Sai số $125/64-176/64=-51/64$. Vì $f''(\xi)=6\xi$, phần dư là $3\xi(1/4)(-3/4)=-9\xi/16$. Giải cho $\xi=17/12\in(1,2)$.
18. Sai số không vượt $0{,}0002+\pi^2/(8N^2)$. Giải $\pi^2/(8N^2)<0{,}0008$ cho $N>\pi/0{,}08\approx39{,}27$. Chọn 40 ô, tức 41 nút. Nếu nhiễu đã lớn hơn mức yêu cầu, cận này không thể xác nhận mục tiêu.
19. Ô đầu cần xét là $[0{,}2,0{,}4]$, $d=0{,}17$. Sai số chiều cao cực đại $2d(h-d)/h=0{,}051$, diện tích $d(h-d)=0{,}0051$. Khi $h=0{,}1$, $d=0{,}07$, các số thành $0{,}042$ và $0{,}0021$. Vị trí tương đối của điểm gấp thay đổi nên tỉ số không bắt buộc bằng 2 và 4.
20. Từng ô sai tối đa $h_i^3\|f''\|_\infty/12$. Vì $h_i^3\le H^2h_i$, tổng bị chặn bởi $\ell H^2\|f''\|_\infty/12$. Không dùng số ô bằng $\ell/H$ trên lưới không đều.
21. Sai số hai phương cùng dấu và đều đạt cực đại tại trung điểm. Giá trị là $(h_t^2+9h_s^2)/4$. Hai lưới cho $10/144=5/72$ và $(1/9+9/144)/4=25/576$. Cùng 36 ô nhưng tăng mật độ theo trục cong hơn có lợi.
22. Trên $[l,r]$, sai số bằng $(x-l)(x-r)$ nên trị tuyệt đối lớn nhất là $(r-l)^2/4$ tại trung điểm. Hai đoạn cho $1/4$ và $1$. Sai số đều là $1$, đạt duy nhất ở $x=2$.
23. Từ mômen của $j^2$ trong [Hệ quả 3.1](../chapters/03-approximation.md#cor-bernstein), $B_nf-f=x(1-x)/n$. Cực đại tại $1/2$ bằng $1/(4n)$. Vì $1/(4n)\le10^{-3}$ tương đương $n\ge250$, chọn $n=250$.
24. Với $e=x^2-(c_0+c_1x)$, tổ hợp đã cho bằng $1/2$, nên $4\|e\|_\infty\ge1/2$. Chọn $c_1=1$, $c_0=-1/8$ cho $e=(x-1/2)^2-1/8$, đạt cận $1/8$. Dấu bằng đòi $e(0)=e(1)=1/8$ và $e(1/2)=-1/8$, nên nghiệm duy nhất.

[Quay lại bài tập Chương 3](../chapters/03-approximation.md#luyen-03)

<a id="mot-bien"></a>

## Một biến

1. $h=1/4$ cho $F_2=1/16+1/96=7/96$. Tại đầu phải $F_5=1-1/6+1/96=81/96$.
2. Có hai tam giác sai số, đáy $h$, chiều cao $h/3$. Chuẩn $L^1$ bằng $h^2/3$, còn supremum bằng $h/3$. Chiều rộng dải biên chỉ giúp chuẩn tích phân.

3. Vì đạo hàm bằng 0 ở hai đầu, cận là $5\pi^2 h^2/24$. Với $C^2$ trên khoảng mở cần chặn chung đạo hàm cấp hai để dùng cùng hằng số, và còn phải xử lý mômen biên. Chẳng hạn $\sqrt t$ có $f''$ không bị chặn.
4. Giải $1-|x-t_i|/h\ge r$ cho đoạn $[t_i-h(1-r),t_i+h(1-r)]$.

5. Mỗi sườn có diện tích $h/2$. Nón đầu có một sườn, nên tỉ số bằng $1/2$.
6. Tử số bằng chính khối lượng dương ở mẫu, kể cả hai đầu.

7. Từ tuyến tính và mômen lẻ bằng 0 được $2t_i-3$.
8. Bước $1/10$, nên kết quả $2+h/3=61/30$.

9. Mômen hai bằng $h^2/6=1/600$, độc lập chiều sườn.
10. Khai triển quanh $c=F_i[f]$ cho phần tăng $m_i(c-F_i[f])^2$. Giá trị nhỏ nhất bằng $m_i(F_i[f^2]-F_i[f]^2)$.

11. Trừ bình phương trung bình khỏi mômen hai được $h^2/6$ ở trong và $h^2/18$ ở biên.
12. Mỗi trung bình bị chặn bởi $\|f\|_\infty$. Tái tạo bằng tổ hợp lồi bảo toàn cận, còn $Q_h1=1$.

13. Nhân ma trận với 6, các hàng là $(4,2,0,0)$, $(1,4,1,0)$, $(0,1,4,1)$, $(0,0,2,4)$. Các tích nón kề có diện tích $h/6$ trước khi chia khối lượng.
14. $F_hA_1=(2/3,1/6,0,0)^T$. Nhân ma trận thêm lần nữa cho thành phần đầu $4/9+1/18=1/2$, khác $2/3$.

15. $\int Q_hf=\sum m_iF_i[f]=\int f\sum A_i=\int f$.
16. Tuyến tính và chuẩn 1 cho $\|Q_h^2(f-g)\|\le\|Q_h\|^2\epsilon=\epsilon$. Nhiễu hằng đạt cận.

17. Sai lệch trung bình $h^2/6$ cộng sai số dây cung $h^2/4$ được $5h^2/12$.
18. Chặn $|f(t)-f(a)|$ bằng $(t-a)\|f'\|_\infty$ rồi lấy trung bình cho $C=1/3$. Hàm $t$ đạt dấu bằng.

19. Khối lượng $h/2$. Chia và đổi biến cho $h\int_0^1x(1+\cos\pi x)\,\mathrm dx=h(1/2-2/\pi^2)$. Hệ số dương nên sai lệch affine vẫn bậc một.
20. Gấp hai bên được $h^2\int_0^1x^2(1+\cos\pi x)\,\mathrm dx=h^2(1/3-2/\pi^2)$. Mômen một bằng 0. Taylor cho cận bậc hai và $f=t^2$ đạt đúng bậc.

[Trở về Chương 4](../chapters/04-f-transform-1d.md)

<a id="loi-04"></a>

### Tính phép biến đổi F từ dữ liệu

21. Hai biên cho $2,3$. Ba nút trong lần lượt cho $(0+24+3)/6=4{,}5$, $(6+12+9)/6=4{,}5$, $(3+36+0)/6=6{,}5$. Tại $2{,}25$ ta được $0{,}75\cdot4{,}5+0{,}25\cdot6{,}5=5$. Tín hiệu gốc bằng $4{,}5$, sai lệch có dấu $+0{,}5$.
22. $h=1$. Ở 0, $1+2/3+1/6=11/6$. Ở 1, $4+1/6=25/6$. Ở 2, $9-6/3+1/6=43/6$. Trung bình hai hệ số đầu là 3. Hàm đúng bằng $9/4$, sai số $3/4$.
23. Mẫu là $(1,4,9)$. Quy tắc trên vectơ mẫu cho $(2,13/3,22/3)$, lớn hơn từng thành phần trước $1/6$. Đường nối nằm trên hàm lồi và khác hàm thật trên mỗi khoảng mở. Ba mẫu không xác định mọi tích phân.
24. Cột tương ứng của $F_hR_h$ có ba hệ số $1/6,4/6,1/6$. Các thay đổi là $1,4,1$ tại ba vị trí liên tiếp và 0 nơi khác. Diện tích tăng $1+4+1=6$ vì ba khối lượng bằng 1, khớp diện tích nón đầu vào nhân 6.
25. Hai hàng ngoài cho $2y_1+y_2=3$ và $y_2+2y_3=9$. Thế $y_1=(3-y_2)/2$, $y_3=(9-y_2)/2$ vào $y_1+4y_2+y_3=12$ được $6+3y_2=12$. Kết quả $(1/2,2,7/2)$. Đây là giải hệ trên lớp affine từng ô. Tái tạo thông thường chỉ nối ba hệ số $(1,2,3)$.
26. Cần $5/(12N^2)\le10^{-3}$, chọn $N=21$. Tại 1, sai số tuyệt đối $2/(3N)-1/(6N^2)=83/2646\approx0{,}03137$. Cận trong không dùng được ở biên.
27. Nửa nón ngoài chỉ tích phân trên một ô nên hai hệ số biên là 2 và 6. Mỗi nón trong chia đều khối lượng cho hai ô kề, nên kết quả $(2,5,6,5,6)^T$. Giá trị gán tại đúng điểm nhảy không làm đổi tích phân.
28. $A_{1/2}=\{v,w\}$, $A_{1/2}^+=\{w\}$, lõi $\{w\}$ và miền dương $\{v,w\}$. Vì $A+B=(1,1,1)$, đây là họ Ruspini trên $U$. Chưa có đoạn thực để áp dụng [Định nghĩa 4.5](../chapters/04-f-transform-1d.md#def-partition).
29. Diện tích ba tam giác lần lượt là $1/2,3/2,1$. Các tử số là $\int_0^1x(1-x)\,\mathrm dx=1/6$, $\int_0^1x^2\,\mathrm dx+\int_1^3 x(3-x)/2\,\mathrm dx=2$ và $\int_1^3 x(x-1)/2\,\mathrm dx=7/3$. Do đó $F_{\mathcal A}x=(1/3,4/3,7/3)^\top$. Tại $3/2$ thu được $(3/4)(4/3)+(1/4)(7/3)=19/12$.
30. Tại $u=1/2$, $\varphi(u)+\varphi(1-u)=1/2$, vi phạm tổng bằng 1 khi tịnh tiến hai sườn đối xứng. Trên từng đoạn con dùng $A_i=(1-u)^2$, $A_{i+1}=1-(1-u)^2$ và đặt các hàm khác bằng 0. Hai sườn bổ sung nhau, liên tục và đơn điệu nghiêm ngặt theo yêu cầu.
31. Miền dương của $A_3$ là $(1,3)$, không có mẫu nào thuộc miền này nên $d_3=0$. Thêm $p=2$ thì $d_3=1$, ba hàm còn lại đã nhận giá trị 1 tại $0,1,3$.
32. $W\mathbf y=(4,12,4)^\top$, chia cho $3/2,2,3/2$ cho $(8/3,6,8/3)^\top$. Tái tạo tại các trung điểm bằng trung bình hai hệ số kề nhau, thu được $(8/3,13/3,6,13/3,8/3)^\top$ có tổng $20$.
33. Trên $[0,1]$, $Q_hf-f=(1-x)/3$, trên $[1,2]$ bằng $(1-x)/3$ theo cùng công thức. Bình phương sai số tích phân bằng $2\int_0^1(1-x)^2/9\,\mathrm dx=2/27$. Theo [Mệnh đề 4.8](../chapters/04-f-transform-1d.md#prp-fuzzy-energy), hiệu hai giá trị $J$ theo thứ tự đã cho là $(1/2)(1/3)^2+(1/2)(1/3)^2=1/9>0$, mặc dù các hệ số $(0,1,2)$ tái tạo đúng $f$.
34. Hai hàng cho cùng cực đại $1$ của tích Łukasiewicz và cùng cực tiểu $1/2$ của phép dư. Do đó $F^\uparrow=(1,1)^\top$, $F^\downarrow=(1/2,1/2)^\top$. Tái tạo trên cho $(1,1,1)^\top$. Tái tạo dưới cho $(1/2,0,1/2)^\top$ vì $(1/2)*(1/2)=0$.

[Quay lại bài tập Chương 4](../chapters/04-f-transform-1d.md#luyen-04)

<a id="hai-bien"></a>

## Hai biến

1. $F_{12}[ts]=(1/6)(1/2)=1/12$, $F_{11}[t^2+s^2]=1/12$. Sau đổi bước, kết quả là $1/24$ và $(1/4+1/16)/6=5/96$.
2. Tái tạo theo $s$ giữ hằng nên sai số bằng $h_t/6$. Chia cho $h_t^2$ được $1/(6h_t)$.

3. Hai số nút khác nhau cho ma trận chữ nhật. Trên tam giác, cận $s$ phụ thuộc $t$, vì thế tích phân của tích tách biến không còn phân tích thành hai tích phân riêng tổng quát.
4. Tử bằng $m_i\nu_j$, nên mọi phần tử bằng 1.

5. Fubini tách tích cho $K=xy^T$. Nếu hai vectơ đều khác 0 thì hạng bằng 1.
6. $K_{ij}=x_i-x_j$ nên $K^T=-K$, đường chéo bằng 0.

7. Lấy trung bình theo $s$ giữ nguyên. Khai triển quanh $t_i$ cho $t_i^2+2t_i\theta_i h_t/3+h_t^2/6$.
8. Cộng hai mômen đầu được $(h_t+h_s)/3$. Tại giá trị giữa hai cạnh kề cũng cần kiểm tra trọng số tái tạo.

9. Hai mômen một là $h/3$ và $-h/3$. Tính tuyến tính cho tổng bằng 0 dù từng trục có sai lệch.
10. Tại mọi điểm dùng tổ hợp lồi của nhiều nhất bốn hệ số. Tại đỉnh có hệ số lớn nhất theo trị tuyệt đối đạt cận.

11. Tách tích cho $h_th_s/9$. Hiệp phương sai vẫn bằng 0 vì trừ tích hai kỳ vọng.
12. Mỗi khoảng theo $t$ có đúng một ô cùng chỉ số theo $s$, tổng $N$. Không đếm các ô chỉ chạm đỉnh.

13. Nhân diện tích ô $h^2$ được $CNh^3+C(N^2-N)h^4\le2Ch^2$. Chuẩn cực đại vẫn chỉ được chặn bởi $Ch$.
14. Trung bình đầu bằng 0 do đổi chỗ hai biến. Trung bình sau dương vì tích trọng số và $t-s$ dương trên một tập có diện tích dương.

[Trở về Chương 5](../chapters/05-f-transform-2d.md)

<a id="loi-05"></a>

### Lưới hai chiều và sai số ở cạnh

15. Đặt $x=(1,3,5)^T/6$. Bảng $K_{ij}=x_i+2x_j$ có các hàng $(3,7,11)/6$, $(5,9,13)/6$, $(7,11,15)/6$. Tâm ô đầu cho $(3+7+5+9)/24=1$. Hàm thật bằng $3/4$.
16. Hai vectơ trung bình có đầu trái $1/6,1/12$, nút thứ hai $1/2,1/4$ và đầu phải $5/6,11/12$. Nhân theo cặp được $1/72,1/8,55/72$.
17. $M_{tt}=2,M_{ts}=3,M_{ss}=4$, nên $C_1=6/12+3/9=5/6$. Tại gốc, hàm và gradient bằng 0. Trung bình đúng bằng $h^2/6+3h^2/9+2h^2/6=5h^2/6$. Dấu bằng đạt được.
18. Tổng mômen hai bằng $1/48$. Mỗi tọa độ 1 thêm $-2h/3=-1/6$. Các sai lệch có dấu là $1/48,-7/48,-15/48$. Cần xét cả dấu khi các đạo hàm trái chiều.
19. Đổi biến $(t,s)\leftrightarrow(s,t)$ trong tích phân cho $K_{ji}=-K_{ij}$, kể cả ở hai góc. Tích với $P^T$ là tam giác dưới. Ma trận vừa tam giác dưới vừa phản đối xứng phải bằng 0, trong khi với $t-s$ có phần tử dưới chéo khác 0.
20. Theo từng trục, hai hệ số của dữ liệu $(0,1/2,1)$ là $(1/6,5/6)$. Tính tách được cho $K^{P,Q}=\frac1{36}\begin{pmatrix}1&5\\5&25\end{pmatrix}$. Tại tâm lấy trung bình bốn phần tử được $1/4$. Ở góc dưới trái hệ số rời rạc là $1/36$, trong khi hệ số tích phân là $(1/3)^2=1/9$.

[Quay lại bài tập Chương 5](../chapters/05-f-transform-2d.md#luyen-05)

<a id="volterra"></a>

## Volterra

1. $g=t^2-t^3/3$. Quả thật $g'+u=2t-t^2+t^2=2t$ và $u(0)=g(0)=0$.
2. $V^m1=(t-a)^m/m!$. Lấy giá trị lớn nhất trước khi tích phân làm mất phép chia cho $m+1$ ở bước kế tiếp.

3. Với $\lambda=2$, tại $t=1$ các tổng Picard lần lượt là $3$, $19/3$, $331/45$ khi $m=1,3,6$. Definition 5 và 7 làm việc với hàm liên tục. (43) chỉ giả sử dữ liệu bình phương khả tích, còn Theorem 4 dùng $g$ liên tục và $k$ trơn để nói đến chuẩn đều. Trong $L^2$, đổi riêng giá trị tại nút không đổi lớp hàm.
4. $V$ dương và $V1=t-a$, nên chuẩn bằng $\ell$.

5. Tích phân bằng $(t-a)^2/2$. Trên tam giác nhân không âm nên chuẩn là $\ell^2/2$.
6. Đạo hàm cho $u'=-2u$, $u(0)=1$. Hàm $e^{-2t}$ thỏa khi thế lại.

7. Từ $u_0=1$, tích phân rồi cộng 1 cho $u_1=1+t$, $u_2=1+t+t^2/2$.
8. Tích phân $\int_0^t(t-s)s^2/2\,\mathrm ds=t^4/24$.

9. Hiệu $w$ hai nghiệm thỏa $w=\lambda^m V_k^m w$. Hệ số chặn chuẩn $(|\lambda|M\ell)^m/m!$ tiến về 0. Chọn $m$ để hệ số dưới 1, suy ra $w=0$.
10. Tích phân phương trình $u(t)=1+\int_0^1u(s)\,\mathrm ds$ cho $\int u=1+\int u$, vô lý.

11. Mọi hằng số là nghiệm. Ngược lại vế phải hằng nên đó là tất cả nghiệm.
12. $\int_0^t(t-s)s^2\,\mathrm ds=t^4/12$, nên $g=t^2-t^4/12$.

13. Vì $u=e^t$, $k(t,t)=e^{t^2}$ và $\lambda=1$, được $\Theta(t)=e^t(1-e^{t^2})$. Hai giá trị biên là 0 và $e(1-e)$.
14. Nhân $k(t,s)u(s)=e^{(t+1)s}$ có nguyên hàm $e^{(t+1)s}/(t+1)$. Trừ tích phân khỏi $e^t$ được $e^t-(e^{t(t+1)}-1)/(t+1)$.

15. Hiệu nghiệm bằng nghịch đảo Volterra tác động lên $\delta g$. Chuỗi giai thừa cho cận $e\,10^{-4}$.
16. $u=\sqrt t$ có $u'=1/(2\sqrt t)$ không bị chặn ở 0. Trên ô đầu tại $h/4$ sai số dây cung bằng $\sqrt h/4$.

[Trở về Chương 6](../chapters/06-volterra.md)

<a id="loi-06"></a>

### Nghiệm và độ ổn định

Dùng trực tiếp định nghĩa tích phân trước khi áp dụng cận Grönwall.

17. Tách $(t+s)(1+s)=t+(t+1)s+s^2$. Tích phân từ 0 tới $t$ bằng $3t^2/2+5t^3/6$, nên $g=1+t-3t^2-5t^3/3$. Tại $1/2$ có $g=13/24$ và $2V_ku=23/24$, tổng $3/2$.
18. Cần $e^2 2^{m+1}/(m+1)!\lt 10^{-3}$. Tại $m=9$ cận xấp xỉ $0{,}002085$, tại $m=10$ còn $0{,}000379$. Tỉ số hai cận liên tiếp là $2/(m+2)$, nên từ $m=1$ cận giảm. Chọn $m=10$, tức 11 hạng kể cả hằng.
19. Hàng đầu liên tục cho $u(0)=1$. Leibniz cho $u'(0)=k(0,0)u(0)=1$. Vì $k_t=s,k_s=t,k_{tt}=0$, công thức cấp hai chỉ còn $k(0,0)u'(0)=1$ tại gốc.
20. Từ hiệu hai phương trình lấy $A=10^{-4}+2\cdot10^{-3}\cdot3=0{,}0061$, $B=2$. Grönwall cho $\|u-\widehat u\|\le0{,}0061e^2<0{,}0451$. Dấu âm của $\lambda$ không giảm cận tuyệt đối.
21. Đặt $v(x)=u(a+\ell x)$. Khi ấy $v(x)=g(a+\ell x)+\lambda\ell\int_0^x k(a+\ell x,a+\ell y)v(y)\,\mathrm dy$. Chuẩn nhân vẫn là $M$, độ dài mới là 1. Tích $|\lambda|\ell M$ được giữ nguyên.
22. Chọn $u(t)$ là khối lượng muối, đơn vị gam. Lượng vào trong $\mathrm ds$ phút là $6\,\mathrm ds$, lượng ra là $3u(s)\,\mathrm ds/100$. Cân bằng cho $u(t)=50+6t-0{,}03\int_0^t u(s)\,\mathrm ds$. Vậy $g(t)=50+6t$, $\lambda=-0{,}03$, $k=1$. Từ $u'=6-0{,}03u$ suy ra $u=200-150e^{-0{,}03t}$. Giới hạn $200$ gam tương ứng $2$ gam/lít, bằng nồng độ vào.
23. Từ $30=60e^{-5\alpha}$ được $\alpha=\log(2)/5$ mỗi phút, tức $\log(2)/300$ mỗi giây. Sau 15 phút, $T=20+60/8=27{,}5^\circ\mathrm C$. Chỉ xác định được tỉ số vì nhân cả hai tham số với cùng một hằng dương giữ nguyên phương trình nguội tự do.
24. Cân bằng là $CT'=P-H(T-T_a)$. Tích phân theo thời gian cho $T(t)=g(t)-(H/C)\int_0^t T(s)\,\mathrm ds$, trong đó $g(t)=T(0)+C^{-1}\int_0^t[P(s)+HT_a(s)]\,\mathrm ds$. Nếu chọn ẩn $u=T-T_a$ thì còn phải trừ $T_a(t)$ khỏi nhiệt độ dự báo, nên không thể giữ nguyên công thức nguồn dành cho phòng có nhiệt độ không đổi.
25. $u(s)=10-6e^{-0{,}2s}$. Ở $t=5$, đóng góp của $0\le s\le2$ là $0{,}3e^{-2{,}5}\int_0^2(10e^{0{,}5s}-6e^{0{,}3s})\,\mathrm ds=6e^{-2{,}5}(e^1-e^{0{,}6})\approx0{,}441$ thiết bị/tháng. Toàn bộ lịch sử cho $6(1-e^{-1})\approx3{,}793$ thiết bị/tháng. Tỉ lệ của nhóm đầu xấp xỉ $11{,}6\%$.
26. $h=150$, $g(t)=60+0{,}01t$, $Ph/(3C)=0{,}5$. Do đó $G_1=60{,}5$, $G_2=61{,}5$, $G_5=65{,}5$. Hàng đầu cho $U_1=60{,}5$, hàng sau cho $U_2=(61{,}5-0{,}25\cdot60{,}5)/1{,}25=37{,}1$. Vậy $T_h(0)=80{,}5^\circ\mathrm C$. Tăng gấp đôi số đoạn giảm độ lệch đầu từ $0{,}5$ xuống $0{,}25$ độ.
27. Biết $y$ và tìm $u$ là loại một. Cần $y(0)=0$. Từ $e^{2t}y(t)=\int_0^t e^{2s}u(s)\,\mathrm ds$, lấy đạo hàm cho $u=y'+2y$. Nếu có phản hồi thì $u(t)=g(t)+3\int_0^t e^{-2(t-s)}u(s)\,\mathrm ds$, là loại hai. Trong công thức khôi phục, đạo hàm của dữ liệu có thể khuếch đại nhiễu.

[Quay lại bài tập Chương 6](../chapters/06-volterra.md#luyen-06)

<a id="ma-tran"></a>

## Ma trận

1. Mỗi cột sau cột đầu có hai nửa trọng số ở hai đầu phần lịch sử, các nút giữa nhận $h$. Trên $[0,1]$, $M_3$ có hàng đầu 0, hàng hai $(1/12,0,0)$, hàng ba $(1/6,1/6,0)$.
2. $f=1$ cho cả hai nguyên hàm nội suy bằng $t-a$, nhưng $Q_hV1(a)=h/3$. Nếu $T$ khác 0, thay $f$ bằng $-f$ không đổi $|Tf|$, trái với tuyến tính.

3. Có $n-1$ tích kề nhau mỗi tích có khối lượng $h/6$, tổng $\ell/6$. Chỉ sau khi nhóm các tích mới có thêm thừa số hiệu hệ số. Với $i>1$, $p_{ii}$ giảm từ $h/2$ xuống $h/4$ theo bước cũ.
4. Hai cận tích phân đều bằng $a$, kể cả khi $A_1(a)=1$.

5. Bốn hàng sau khi chia cho $h/2$ là $(0,1,1,1)$, $(0,1,2,2)$, $(0,0,1,2)$ và $(0,0,0,1)$. Đếm số sườn nằm trước cận trên.
6. Đổi tổng hữu hạn với tích phân, dùng $\sum_i A_i(s)=1$.

7. $K$ toàn số 1. Tích Hadamard giữ mọi phần tử của $P^T$, nên $M_h=P^T$.
8. Mỗi sườn cho $\int_0^h(x/h)^2\,\mathrm dx=h/3$. Kết quả lần lượt là $2h/3,h/3$.

9. Đặt $z=(s-t_i)/h$. Tích $z(1-z)=1/4-(z-1/2)^2$ đạt $1/4$ ở giữa ô.
10. $F_h1$ toàn 1, nên tổng cột cho đúng $t_j-a$. Tái tạo nối các giá trị của cùng hàm affine.

11. Hình thang trên mẫu $t$ chính xác. Chỉ mẫu đầu bị tăng $h/3$ với trọng số $h/2$. Giá trị là $t_j^2/2+h^2/6$.
12. Mẫu cuối bị giảm $h/3$ với trọng số $h/2$, vừa đủ triệt tiêu sai lệch ở đầu trái.

13. Đặt $x=F_ha,y=F_hb$. Tách tích cho $K_{ij}=x_i y_j$, vậy $M_h=\operatorname{diag}(x)P^T\operatorname{diag}(y)$.
14. Mỗi tổng hàng trị tuyệt đối bị chặn bởi $\|k\|_\infty\sum_jp_{ji}$. Chọn nhân 1, hàng cuối có tổng đúng bằng $\ell$.

[Trở về Chương 7](../chapters/07-operational-matrix.md)

<a id="loi-07"></a>

### Lập ma trận và ước lượng phần tích

15. $h=1$. Diện tích ba ô là $3/2,1,2$. Cộng dồn cho $(0,3/2,5/2,9/2)^T$. Đây là tích phân của hàm tái tạo tại nút. Không cần lấy trung bình vectơ hệ số thêm lần nữa.
16. Nguyên hàm bằng $(h/2)^2/(2h)=h/8=1/32$. Nội suy nối 0 và $h/2$ cho $h/4=1/16$. Chênh $1/32$. Hệ số $1/h$ của đạo hàm hai đã làm mất một lũy thừa của $h$.
17. Dùng $K=xx^T$, $x=(1,3,5)^T/6$. Nhân từng phần tử với $P^T$ cho hàng hai $(3,9,0)/144$, hàng ba $(5,30,25)/144$. Tích với vectơ 1 là $(0,1/12,5/12)^T$. So với $t^3/2$ tại ba nút được $(0,1/16,1/2)^T$ cho nghiệm tích phân thật.
18. Hai hiệu đầu cuối là $3,-3$. Sai lệch bằng $9\theta(1-\theta)$, tại giữa bằng $9/4$. Tích phân bằng $9\cdot0{,}2/6=0{,}3$. Hai hiệu trái dấu làm sai lệch dương.
19. Cận là $(5/8)4h^2=2{,}5/N^2$. Nghiệm $N\ge50$. Điều này chỉ áp dụng trực tiếp cho $V$ không nhân, không thay tùy ý bằng $V_k$.

[Quay lại bài tập Chương 7](../chapters/07-operational-matrix.md#luyen-07)

<a id="he-roi-rac"></a>

## Hệ rời rạc

1. $h=1/2$, đường chéo là $1,0,0$ nên định thức bằng 0. Với $g=t$, hàng hai đòi $-1/6=1/2$, vô lý.
2. $U_1=1$. Trừ hai hàng liên tiếp cho $(1-h/2)U_{i+1}=(1+h/2)U_i$. Vậy $U_i=((1+h/2)/(1-h/2))^{i-1}$, với ba nút trên $[0,1]$ được $1,5/3,25/9$.

3. Từ $B_h\mathbf U_h=\mathbf G$ trừ $B_hF_hu=\mathbf G+\mathbf r_h$ được $B_h(\mathbf U_h-F_hu)=-\mathbf r_h$. Sau khi kiểm tra khả nghịch mới nhân với nghịch đảo.
4. Cột đầu của $P$ bằng 0 nên hàng đầu là $(1,0,\ldots,0)$. Do đó $U_1=G_1$.

5. $q=3/(n-1)$ nên $n>4$. Với $n=4$ điều kiện đủ chưa thỏa.
6. Tích đường chéo là $-1$, khác 0. Dấu âm không cản thế tiến.

7. Hàng đầu 0, hàng hai 1, hàng ba 2, tổng 3. Không tính phép chia.
8. Giải riêng với vế phải $e_j$. Mọi hàng trước $j$ cho nghiệm bằng 0 theo thế tiến. Đó chính là phần trên đường chéo của cột $j$.

9. Hàng đầu $y_1=1/(1-q)$. Trừ hai hàng cho $y_{i+1}=(1+q)y_i/(1-q)$, nên $y_i=\theta^{i-1}/(1-q)$.
10. $\theta=2$ và $1/(1-q)=3/2$. Cận bằng $8\cdot3/2=12$.

11. $v=t$ nên I bằng $\theta_i h/3$. II bằng 0 vì hình thang đúng với hằng. III bằng 0 vì mọi trung bình đều bằng 1. Chọn $g=1-\lambda t$ để dữ liệu tương thích.
12. Khối đầu cấp $n-1$ không đổi. Hàng cuối cho $\Delta U_n=\delta/B_{nn}$ nếu hệ khả nghịch.

13. Với $B=h$, $G=h$ nghiệm là 1. Dùng nghiệm thử 0 cho phần dư $-h$, sai số 1 vì $\|B^{-1}\|=1/h$.
14. $B_h=\mathrm{Id}$, $\mathbf U_h=F_hg$. Phần dư hệ số bằng 0. Sai số hàm vẫn là $\|g-Q_hg\|_\infty$ vì $u=g$.

[Trở về Chương 8](../chapters/08-convergence.md)

<a id="loi-08"></a>

### Thế tiến và truy tìm sai số

15. $G=(1/6,1/2,5/6)^T$. Chéo hai hàng sau bằng $5/4$. Suy ra $U_1=1/6$, $U_2=(1/2-1/24)4/5=11/30$, $U_3=(5/6-1/24-11/60)4/5=73/150$. Trung bình hai số cuối là $32/75$.
16. Hai ẩn đầu giữ nguyên. $U_3$ tăng $0{,}01/(5/4)=0{,}008$. Nội suy thay đổi lần lượt $0,0{,}004,0{,}008$ tại ba điểm.
17. Cận bằng $0{,}001+6\cdot0{,}0003=0{,}0028$, chưa đủ để xác nhận. Muốn dùng cùng cận, cần phần dư dưới $(0{,}002-0{,}001)/6=1/6000$. Không được từ cận trên lớn suy ra sai số thật lớn.
18. $v=t^2/2$ nên $I_3=-h/3+h^2/12=-7/48$. Hình thang đúng với $t$ nên $II_3=0$. Hai cột biên trong III có sai lệch trái dấu và cùng trọng số $h/2$, do đó $III_3=0$. Kiểm tra $F_3u=5/6$, $(M_hF_hu)_3=1/2$ và $G_3=23/48$ nên $r_3=-7/48$.
19. Đường chéo sau bằng $1-3{,}96/4=0{,}01$. Suy ra $\Delta U_2=0{,}01$ và $\Delta U_3=3{,}96\cdot(1/2)\cdot0{,}01/0{,}01=1{,}98$. Sự khuếch đại tiếp diễn qua các hàng, dù hệ khả nghịch.

[Quay lại bài tập Chương 8](../chapters/08-convergence.md#luyen-08)

<a id="chi-phi"></a>

## Chi phí

1. $101\cdot100/2=5050$ tích. Số cặp cầu phương tăng bốn lần.
2. Một điểm giữa sườn cho trung bình chuẩn hóa $h/2=1/4$ thay vì $h/3=1/6$. Tổng trọng số vẫn bằng 1 nhưng mômen thứ nhất sai.

3. Với $q$ cố định và chi phí tính hàm bị chặn, S2 và S5 đều có chặn bậc hai. Giải trực tiếp kiểm tra phép thế tiến trên cùng ma trận. Nghiệm chế tạo còn kiểm tra việc lập ma trận và nguồn.
4. Ba cột ứng với ba trung điểm. Các hàng là $(1,0,0)$, $(1/2,1/2,0)$, $(0,1/2,1/2)$, $(0,0,1)$. Mỗi trung điểm có hai nón giá trị $1/2$.

5. Có $100\cdot4=400$ cột. Mỗi cột có hai phần tử dương nên tổng là 800.
6. Tính cả đường chéo cho $101\cdot102/2=5151$. Có thể bỏ hàng đầu khi lập riêng $M_h$.

7. Hai ô chỉ số $r,l$ chạm các nút $r,r+1$ và $l,l+1$. Cần $r+1\ge l$. Có $N(N+1)/2+N-1$ cặp ô, mỗi cặp $q^2$ điểm. Kết quả tính cả dải ngay trên đường chéo.
8. Chia $(n-1)^2q^2$ cho $n(n+1)/2$. Với $q$ cố định giới hạn là $2q^2$, bằng 32 khi $q=4$.

9. Dùng $2e(0{,}05)^{2q}/(2q)!$. Với $q=2$ cận khoảng $1{,}42\cdot10^{-6}$, với $q=3$ khoảng $1{,}18\cdot10^{-10}$. Chọn 3. Tích có nón cần cận riêng.
10. Thế $q^2$ cùng bậc $n$ vào $(n-1)^2q^2$ được bậc ba.

11. Mẫu $1-0{,}2=0{,}8$ dương. Tử bằng $2(0{,}01+0{,}1)=0{,}22$, cận là $0{,}275$.
12. Tách sai số thành rời rạc, cầu phương và số học máy. Tăng $q$ ở $h$ cố định chỉ nhắm vào phần cầu phương. Thử giữ $q$ lớn rồi giảm $h$ để phân biệt.

[Trở về Chương 9](../chapters/09-complexity.md)

<a id="loi-09"></a>

### Cầu phương và chi phí thực tế

13. Hai trung điểm $1/4,3/4$ có trọng số chuẩn hóa $1/2$. Giá trị số $(1/16+9/16)/2=5/16$. Đúng bằng $1/4+1/24=7/24$ khi dùng hai điểm vì tích là đa thức bậc ba từng sườn. Sai số một điểm $1/48$.
14. Có $4000^2$ số, mỗi số 8 byte. Bảng đầy đủ cần $128\,000\,000$ byte. Một khối cần $100\cdot4000\cdot8=3\,200\,000$ byte. Đây chỉ là bộ nhớ cho bảng nhân, chưa tính kết quả và mảng tạm.
15. Tổng hàng cho $\|\delta B\|\le6\cdot10^{-5}$. Tích với $C$ bằng $0{,}00024<1$. Cận nghiệm là $4\cdot 6\cdot10^{-5}\cdot2/(1-0{,}00024)<0{,}000481$. Không cộng thêm hệ số $n$ vì đã dùng tổng trọng số.
16. Chọn $k=1$ để mọi phần tử $K$ bằng 1. Kiểm tra ma trận tam giác dưới, hàng đầu toàn 0, và tích với vectơ 1 bằng $(t_i-a)_i$. Dùng nhầm $P$ sẽ làm hàng đầu khác 0 và tổng hàng cuối không bằng $\ell$.
17. Tại 100 ô, tổng $2\cdot10^{-4}+3\cdot10^{-6}+10^{-7}=0{,}0002031$. Tại 200 ô, tổng $5\cdot10^{-5}+3{,}75\cdot10^{-7}+10^{-7}=0{,}000050475$. Lưới sau đủ theo cận.

[Quay lại bài tập Chương 9](../chapters/09-complexity.md#luyen-09)

<a id="tai-lap"></a>

## Tái lập

1. Example 2, F gốc, $n=11,21$ cho $\log_2(0{,}0277842/0{,}0139478)\approx0{,}994$. Tại nút trong, $\log_2(0{,}00166250/0{,}000416406)\approx1{,}997$.
2. Hai nút là $4/9,5/9$, trọng số đều $1/2$. Mười ô cho mười một nút và $0{,}5$ là nút thứ sáu.

3. Có thể báo cáo nghiệm đúng đã qua phép thế, sai lệch ở hàng $t=0{,}5$ của Table 1 và thử giữ $n,q$ cố định rồi đổi riêng hai biên. Cần kiểm tra thêm Table 2 vì $g$ bậc hai phân biệt lấy mẫu toàn bộ với chỉ sửa biên.
4. Ghi mã E2, $n=101$, hai biên nửa nón, $q=4$, chín giá trị $t$ từ $0{,}1$ đến $0{,}9$. Tính $|u(t)-u_h(t)|$, đối chiếu cột F, rồi làm lại với $q=8$.

5. Tỉ số nhiễu nằm giữa $0{,}99/1{,}01$ và nghịch đảo. Lấy log cho cận $\log_2(1{,}01/0{,}99)\approx0{,}0289$.
6. Lưu max trên nút rồi trên lưới 64 đoạn mỗi ô. Dùng $u=t^2$ với mẫu chính xác để kiểm tra mã. Hai giá trị phải là 0 và $h^2/4$.

7. Ghi độ chính xác xuất số, tra giá trị chưa làm tròn. Nếu vẫn bằng 0, đánh dấu bậc không xác định. Không thay 0 bằng hằng số tùy ý trước khi lấy log.
8. Giữ cùng máy, dữ liệu, chuẩn sai số và phạm vi đo. Chạy khởi động, lấy trung vị ít nhất ba lần ở mỗi lưới. Báo riêng kết quả cùng $N$ và kết quả nằm trong cùng ngân sách.

[Trở về Chương 10](../chapters/10-research.md)

<a id="loi-10"></a>

### Đọc số liệu và kiểm tra bậc

9. Bước giảm theo tỉ số $15/10=1{,}5$. Vì $0{,}009/0{,}004=2{,}25=1{,}5^2$ nên $p=2$. Dùng $\log_2$ trực tiếp sẽ cho khoảng $1{,}17$.
10. Các khoảng bao là $[0{,}00395,0{,}00405]$ và $[0{,}00095,0{,}00105]$. Cận dưới là $\log_2(0{,}00395/0{,}00105)\approx1{,}91$ và cận trên $\log_2(0{,}00405/0{,}00095)\approx2{,}09$. Không đủ dữ liệu để xác nhận đúng bằng 2.
11. Max hai đầu giảm từ $1/30$ xuống $1/60$, bậc 1. Max trong giảm từ $1/600$ xuống $1/2400$, bậc 2. Max mọi nút do hai đầu quyết định nên bậc 1. Chưa biết đủ để kết luận cho mọi điểm giữa các nút.
12. Ở hàng này chia từng số chưa làm tròn cho cột printed. Cột F cho tỉ số gần $13{,}68118$ và cột ends gần $0{,}99982$. Thay riêng quy ước biên làm thay đổi tỉ số. Sự gần nhau của hai số không xác nhận cách cài đặt của tác giả.
13. Hệ số nằm giữa $1/2$ và $3/2$ nên có cận hai phía bậc hai. Với $j$ chẵn hệ số là $3/2$, lẻ là $1/2$. Tỉ số liên tiếp luân phiên 12 và $4/3$, bậc đo là $2\pm\log_2 3$. Điều kiện về hệ số tiệm cận trong định lý là thiết yếu cho cách chứng minh đó.

[Quay lại bài tập Chương 10](../chapters/10-research.md#luyen-10)
